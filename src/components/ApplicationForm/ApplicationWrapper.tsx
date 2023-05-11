import React from "react";
import clsx from "clsx";
import ApplicationForm from "@/components/ApplicationForm/ApplicationForm";
import SuccessSection from "@/components/ApplicationForm/SuccessSection";

export default function ApplicationWrapper() {
  const [submitted, setSubmitted] = React.useState(false);

  return (
    <div
      id="apply"
      className={clsx([
        "-my-16",
        "max-w-3xl",
        "px-6",
        "sm:px-16",
        "mx-auto",
        "bg-white",
        "rounded-2xl",
        "drop-shadow-lg",
        "py-12",
      ])}
    >
      {!submitted && <ApplicationForm setSubmitted={setSubmitted} />}
      {submitted && <SuccessSection />}
    </div>
  );
}
