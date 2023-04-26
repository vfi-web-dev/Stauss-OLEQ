import React from "react";
import clsx from "clsx";
import ApplicationForm from "@/components/ApplicationForm/ApplicationForm";

export default function ApplicationWrapper() {
  return (
    <div
      id="application"
      className={clsx([
        "-my-16",
        "max-w-3xl",
        "px-16",
        "mx-auto",
        "bg-white",
        "rounded-2xl",
        "drop-shadow-lg",
        "py-12",
      ])}
    >
      <ApplicationForm />
    </div>
  );
}
