import React from "react";
import { BarChart4Icon, LandmarkIcon, PieChartIcon } from "lucide-react";
import { useInView } from "react-intersection-observer";
import { Transition } from "@headlessui/react";
import { cn } from "@/lib/utils";

export default function HowItWorks() {
  const { ref, inView } = useInView();
  return (
    <div id="how-it-works" ref={ref} className={cn(["px-8"])}>
      {/* <Transition */}
      {/*   show={inView} */}
      {/*   enter="transition-all duration-500" */}
      {/*   enterFrom="opacity-0 translate-y-20" */}
      {/*   enterTo="opacity-100 translate-y-0" */}
      {/*   leave="transition-all duration-1000" */}
      {/*   leaveFrom="opacity-100 translate-y-0" */}
      {/*   leaveTo="opacity-0 translate-y-20" */}
      {/* > */}
      <div
        className={cn(["py-12", "max-w-3xl", "mx-auto"])}
      >
        <div className={cn(["text-center"])}>
          <div className={cn(["py-4"])}>
            <h1
              className={cn([
                "text-4xl",
                "py-4",
                "font-semibold",
                "font-serif",
              ])}
            >
              We connect{" "}
              <span className={cn(["text-sky-600"])}>
                You
              </span>{" "}
              with the <span className={cn(["text-sky-600"])}>Right</span>{" "}
              funding source
            </h1>
            <p
              className={cn([
                "text-gray-400",
                "text-lg",
              ])}
            >
              Our network of trusted lenders provides an exceptional experience
              for our clients since we ensure that they are a good fit for your
              organization
            </p>
          </div>
        </div>
        <div
          className={cn([
            "grid",
            "grid-cols-3",
            "sm:gap-4",
            "items-center",
            "sm:pt-10",
            "pt-8",
          ])}
        >
          <Card
            title="Complete Our 2 Minute Form"
            description={"Provide a brief overview of your funding requirements so we can connect you with the right funding source for your organization."}
            icon={
              <BarChart4Icon className={cn(["h-6", "w-6", "text-white"])} />
            }
          />
          <Card
            title="Match the Right Funding Source"
            description="Get connected with a funding partner that can approve and provide adequate funding for your capital requirements. We make sure the funding source is the right fit for your organization based on your current profile."
            icon={<PieChartIcon className={cn(["h-6", "w-6", "text-white"])} />}
          />
          <Card
            title="Receive an Attractive Term Sheet"
            description="Connect directly with the right funding partner to discuss your needs and receive a term sheet when you are ready to move forward."
            icon={<LandmarkIcon className={cn(["h-6", "w-6", "text-white"])} />}
          />
        </div>
      </div>
      {/* </Transition> */}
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
      className={cn([
        "col-span-3",
        "sm:col-span-1",
        "h-full",
        "text-center",
        "pb-6",
      ])}
    >
      <div
        className={cn([
          "sm:block",
          "sm:space-x-0",
        ])}
      >
        <div
          className={cn([
            "rounded-full",
            "bg-sky-600",
            "p-4",
            "inline-flex",
          ])}
        >
          {icon}
        </div>
        <h3
          className={cn([
            "pt-6",
            "text-3xl",
            "sm:text-2xl",
            "font-semibold font-serif",
          ])}
        >
          {title}
        </h3>
      </div>
      <p className={cn(["p-4", "text-lg"])}>
        {description}
      </p>
    </div>
  );
}
