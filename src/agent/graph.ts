import * as fs from "fs";
import * as path from "path";
import { execSync } from "child_process";
import { chromium } from "playwright";

import { tool } from "@langchain/core/tools";
import { SystemMessage } from "@langchain/core/messages";
import { ChatOpenAI } from "@langchain/openai";
import { MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { ToolNode, toolsCondition } from "@langchain/langgraph/prebuilt";
import { z } from "zod";

// Treat the current project directory as the only allowed filesystem root.
const REPO_ROOT = path.resolve(process.cwd());
const ARTIFACTS_DIR = path.join(REPO_ROOT, ".agent_artifacts");

// Resolve user-provided paths safely and reject anything outside the repo.
function resolveRepoPath(inputPath: string) {
  const fullPath = path.resolve(REPO_ROOT, inputPath);
  const relative = path.relative(REPO_ROOT, fullPath);

  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error("Path must stay inside the repository.");
  }

  return fullPath;
}

function listRepoFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    if (
      entry.name === "node_modules" ||
      entry.name === ".git" ||
      entry.name === ".next"
    ) {
      continue;
    }

    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...listRepoFiles(fullPath));
    } else {
      files.push(path.relative(REPO_ROOT, fullPath));
    }
  }

  return files;
}

function assertLocalUrl(inputUrl: string) {
  const parsed = new URL(inputUrl);
  const isLocalHost =
    parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";

  if (!isLocalHost) {
    throw new Error(
      "inspect_local_page only supports localhost or 127.0.0.1 URLs.",
    );
  }

  return parsed.toString();
}

// Tool the model can call to discover files in this repository.
const findFilesTool = tool(
  async ({ query }) => {
    const normalizedQuery = query.trim().toLowerCase();
    const allFiles = listRepoFiles(REPO_ROOT);

    const matches = normalizedQuery
      ? allFiles.filter((file) => file.toLowerCase().includes(normalizedQuery))
      : allFiles;

    if (matches.length === 0) {
      return `No files found matching "${query}" inside the repository.`;
    }

    return matches.slice(0, 200).join("\n");
  },
  {
    name: "find_files",
    description:
      "Find files in the repository by partial path or filename. Use this before read_file if you are unsure of the exact path.",
    schema: z.object({
      query: z
        .string()
        .describe("A partial filename or path fragment, such as 'layout', 'graph.ts', or 'components/Layout'."),
    }),
  }
);

// Tool the model can call to read a text file from this repository.
const readFileTool = tool(
  async ({ path: inputPath }) => {
    const fullPath = resolveRepoPath(inputPath);
    if (!fs.existsSync(fullPath)) {
      return `File not found inside repository: ${inputPath}. Use a repo-relative path such as "package.json" or "src/agent/graph.ts".`;
    }
    return fs.readFileSync(fullPath, "utf-8");
  },
  {
    name: "read_file",
    description:
      "Read a UTF-8 text file from the repository. Path must be relative to the repo root, for example 'package.json' or 'src/agent/graph.ts'.",
    schema: z.object({
      path: z.string(),
    }),
  }
);

// Tool the model can call to write a text file inside this repository.
const writeFileTool = tool(
  async ({ path: inputPath, content }) => {
    const fullPath = resolveRepoPath(inputPath);
    fs.writeFileSync(fullPath, content, "utf-8");
    return `Successfully wrote to ${inputPath}`;
  },
  {
    name: "write_file",
    description:
      "Write or update a UTF-8 text file inside this repository. Path must be relative to the repo root, for example 'src/agent/graph.ts'.",
    schema: z.object({
      path: z.string(),
      content: z.string(),
    }),
  }
);

// Reviewer-style tool: run a build and return the error output if it fails.
const runBuildTool = tool(
  async () => {
    try {
      execSync("npm run build", {
        cwd: REPO_ROOT,
        stdio: "pipe",
      });
      return "Build passed with no errors.";
    } catch (error: any) {
      const stderr = error?.stderr?.toString?.() ?? "";
      const stdout = error?.stdout?.toString?.() ?? "";
      return `Build failed.\n\nSTDOUT:\n${stdout}\n\nSTDERR:\n${stderr}`;
    }
  },
  {
    name: "run_build_check",
    description:
      "Run 'npm run build' in the repository and return any build or type errors. Use this after changing code to review your work.",
    schema: z.object({}),
  }
);

// Visual inspection tool: open a local page, capture a screenshot, and summarize it.
const inspectLocalPageTool = tool(
  async ({ url, fullPage = true }) => {
    const safeUrl = assertLocalUrl(url);
    fs.mkdirSync(ARTIFACTS_DIR, { recursive: true });

    const screenshotDir = path.join(ARTIFACTS_DIR, "screenshots");
    fs.mkdirSync(screenshotDir, { recursive: true });

    let browser;
    try {
      try {
        browser = await chromium.launch({ headless: true, channel: "chrome" });
      } catch {
        browser = await chromium.launch({ headless: true });
      }

      const page = await browser.newPage({
        viewport: { width: 1440, height: 1024 },
      });

      const consoleErrors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") {
          consoleErrors.push(msg.text());
        }
      });

      await page.goto(safeUrl, { waitUntil: "networkidle", timeout: 30000 });

      const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
      const screenshotPath = path.join(
        screenshotDir,
        `page-${timestamp}.png`,
      );

      await page.screenshot({ path: screenshotPath, fullPage });

      const title = await page.title();
      const headings = await page.locator("h1, h2, h3").allInnerTexts();
      const bodyText = await page.locator("body").innerText();
      const excerpt = bodyText.replace(/\s+/g, " ").trim().slice(0, 1200);

      return JSON.stringify(
        {
          url: safeUrl,
          title,
          screenshotPath: path.relative(REPO_ROOT, screenshotPath),
          headings: headings.slice(0, 10),
          consoleErrors: consoleErrors.slice(0, 20),
          bodyExcerpt: excerpt,
        },
        null,
        2,
      );
    } catch (error: any) {
      return `Failed to inspect local page: ${error?.message ?? String(error)}. If Playwright cannot find a browser, run 'npx playwright install chromium'.`;
    } finally {
      await browser?.close();
    }
  },
  {
    name: "inspect_local_page",
    description:
      "Open a localhost or 127.0.0.1 URL, capture a screenshot into the repo, and return the page title, headings, excerpt, and console errors.",
    schema: z.object({
      url: z.string().url(),
      fullPage: z.boolean().optional(),
    }),
  }
);

// The agent is only allowed to use these repo-scoped tools.
const tools = [
  findFilesTool,
  readFileTool,
  writeFileTool,
  runBuildTool,
  inspectLocalPageTool,
];

// ToolNode is the LangGraph node that actually executes tool calls.
const toolNode = new ToolNode(tools);

// ChatOpenAI is the model that decides whether to answer directly
// or emit a tool call for read_file / write_file.
const model = new ChatOpenAI({
  model: "gpt-4o",
}).bindTools(tools);

// This node sends the conversation history to the model and appends
// the model's next message to the graph state.
const callModel = async (state: typeof MessagesAnnotation.State) => {
  const systemMessage = new SystemMessage(
    [
      "You are a repository-scoped coding agent.",
      "Use find_files when a path is unclear.",
      "Use read_file before changing existing files you have not inspected yet.",
      "After using write_file for code changes, use run_build_check to review whether the project still builds.",
      "Use inspect_local_page to inspect localhost pages after frontend changes.",
      "All file paths must stay relative to the repository root.",
    ].join(" ")
  );

  return {
    messages: [await model.invoke([systemMessage, ...state.messages])],
  };
};

// Graph flow:
// 1. Start at "agent"
// 2. If the model requests a tool, go to "tools"
// 3. After the tool runs, return to "agent"
// 4. If no tool is requested, the graph ends
export const graph = new StateGraph(MessagesAnnotation)
  .addNode("agent", callModel)
  .addNode("tools", toolNode)
  .addEdge("__start__", "agent")
  .addConditionalEdges("agent", toolsCondition)
  .addEdge("tools", "agent")
  .compile();
