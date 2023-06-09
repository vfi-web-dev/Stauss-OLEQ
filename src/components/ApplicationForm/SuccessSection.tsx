import { cn } from "@/lib/utils";
import React from "react";

export default function SuccessSection() {
  return (
    <div className={cn(["text-center"])}>
      <div className={cn(["pb-4"])}>
        <h1
          className={cn([
            "text-4xl",
            "font-semibold",
            "pb-4",
          ])}
        >
          Information Submitted!
        </h1>
        <h2 className={cn(["text-2xl", "text-sky-600"])}>
          Thank you for letting us help you grow your business
        </h2>
        <h3 className={cn(["py-3", "text-lg italic"])}>
          We will reach out shortly, but if you are ready to schedule an
          appointment with one of our specialists, please select a convenient
          time below.
        </h3>
      </div>
      <iframe
        src="https://vfin.youcanbook.me/?noframe=true&skipHeaderFooter=true"
        id="ycbmiframevfin"
        style={{
          width: "100%",
          height: "1000px",
          border: "0px",
          backgroundColor: "transparent",
        }}
      />
      <div
        dangerouslySetInnerHTML={{
          __html: `
<script>window.addEventListener && window.addEventListener("message", function(event){if (event.origin === "https://vfin.youcanbook.me"){document.getElementById("ycbmiframevfin").style.height = event.data + "px";}}, false);</script>
`,
        }}
      />
    </div>
  );
}
