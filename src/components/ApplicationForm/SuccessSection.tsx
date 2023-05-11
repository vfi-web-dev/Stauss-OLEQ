import React from "react";
import clsx from "clsx";

export default function SuccessSection() {
  return (
    <div className={clsx(["text-center"])}>
      <div className={clsx(["pb-4"])}>
        <h1
          className={clsx([
            "text-4xl font-semibold",
            "pb-4",
            "text-gray-600",
          ])}
        >
          Information Submitted!
        </h1>
        <h2 className={clsx(["text-2xl", "text-sky-600"])}>
          Thank you for letting us help you grow your business
        </h2>
        <h3 className={clsx(["py-3", "text-lg italic"])}>
          We will reach out shortly, but if you are ready to schedule an
          appointment with one of our specialists, please select a convenient
          time below.
        </h3>
      </div>
      <iframe
        src="https://danjohnuniversity.youcanbook.me/?noframe=true&skipHeaderFooter=true"
        id="ycbmiframedanjohnuniversity"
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
<script>window.addEventListener && window.addEventListener("message", function(event){if (event.origin === "https://danjohnuniversity.youcanbook.me"){document.getElementById("ycbmiframedanjohnuniversity").style.height = event.data + "px";}}, false);</script>
`,
        }}
      />
    </div>
  );
}
