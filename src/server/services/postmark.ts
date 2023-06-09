import { env } from "@/env.mjs";
import * as p from "postmark";

export const postmark = new p.ServerClient(env.POSTMARK_SERVER_TOKEN);
