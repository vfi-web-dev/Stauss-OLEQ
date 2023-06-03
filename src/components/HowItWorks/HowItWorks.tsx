import React from "react";
import clsx from "clsx";
import { BarChart4Icon, LandmarkIcon, PieChartIcon } from "lucide-react";
import { useInView } from "react-intersection-observer";
import { Transition } from "@headlessui/react";

export default function HowItWorks() {
  const { ref, inView } = useInView();
  return (
    <div id="how-it-works" ref={ref}>
      <Transition
        show={inView}
        enter="transition-all duration-500"
        enterFrom="opacity-0 translate-y-20"
        enterTo="opacity-100 translate-y-0"
        leave="transition-all duration-1000"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 translate-y-20"
      >
        <div
          className={clsx(["py-12", "max-w-3xl", "mx-auto"])}
        >
          <div className={clsx(["text-center"])}>
            <div className={clsx(["py-4"])}>
              <h1
                className={clsx([
                  "text-4xl",
                  "py-4",
                  "font-semibold",
                  "font-serif",
                ])}
              >
                <span className={clsx(["text-blue-700"])}>
                  V Financial Sourcing
                </span>{" "}
                connects you with the{" "}
                <span className={clsx(["text-blue-700"])}>right</span>{" "}
                funding source to facilitate a seamless transaction
              </h1>
              <p className={clsx(["max-w-sm", "mx-auto", "text-slate-500"])}>
                Our network of trusted lenders provides an exceptional
                experience for our clients since we ensure that they are a good
                fit for your organization
              </p>
            </div>
          </div>
          <div
            className={clsx([
              "grid",
              "grid-cols-3",
              "gap-4",
              "items-center",
              "pt-10",
              "px-4",
            ])}
          >
            <Card
              title="Complete Our 2 Minute Form"
              description={"Provide a brief overview of your funding requirements so we can connect you with the right funding source for your organization."}
              icon={
                <BarChart4Icon className={clsx(["h-6", "w-6", "text-white"])} />
              }
            />
            <Card
              title="Match the Right Funding Source"
              description="Get connected with a funding partner that can approve and provide adequate funding for your capital requirements. We make sure the funding source is the right fit for your organization based on your current profile."
              icon={
                <PieChartIcon className={clsx(["h-6", "w-6", "text-white"])} />
              }
            />
            <Card
              title="Receive an Attractive Term Sheet"
              description="Connect directly with the right funding partner to discuss your needs and receive a term sheet when you are ready to move forward."
              icon={
                <LandmarkIcon className={clsx(["h-6", "w-6", "text-white"])} />
              }
            />
          </div>
        </div>
      </Transition>
    </div>
  );
}

function Card({
  title,
  icon,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div
      className={clsx([
        // "rounded-lg",
        // "drop-shadow-lg",
        "p-8",
        // "bg-white",
        "col-span-3",
        "sm:col-span-1",
        "h-full",
        "text-center",
      ])}
    >
      <div
        className={clsx([
          "flex",
          "sm:block",
          "space-x-4",
          "items-center",
          "sm:space-x-0",
        ])}
      >
        <div
          className={clsx([
            "rounded-full",
            "bg-blue-600",
            "p-4",
            "inline-flex",
          ])}
        >
          {icon}
        </div>
        <h3 className={clsx(["py-6", "text-3xl", "font-semibold font-serif"])}>
          {title}
        </h3>
      </div>
      <p className={clsx(["p-4", "sm:p-0"])}>{description}</p>
    </div>
  );
}
