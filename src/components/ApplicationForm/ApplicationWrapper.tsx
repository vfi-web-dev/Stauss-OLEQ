import React from "react";
import ApplicationForm from "@/components/ApplicationForm/ApplicationForm";
import SuccessSection from "@/components/ApplicationForm/SuccessSection";
import { cn } from "@/lib/utils";

export default function ApplicationWrapper() {
  const [submitted, setSubmitted] = React.useState(false);

  return (
    <div className={cn(["flex justify-center", "px-6", "sm:px-16"])}>
      <div
        id="apply"
        className={cn([
          "max-w-3xl",
          "px-6",
          "sm:px-16",
          "rounded-sm",
          "py-12",
          "border",
        ])}
      >
        {!submitted && <ApplicationForm setSubmitted={setSubmitted} />}
        {submitted && <SuccessSection />}
      </div>
    </div>
  );
}
