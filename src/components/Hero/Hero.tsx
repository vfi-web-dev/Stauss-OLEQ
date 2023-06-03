import React from "react";
import clsx from "clsx";
import Image from "next/image";
import { Transition } from "@headlessui/react";

export default function Hero() {
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setShow((prev) => !prev);
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div
      className={clsx([
        "bg-gradient-to-b",
        "from-blue-800",
        "bg-gradient-to-r",
        "to-blue-700",
      ])}
    >
      <div className={clsx(["text-center", "py-12", "max-w-2xl", "mx-auto"])}>
        <h1
          className={clsx([
            "text-4xl",
            "font-semibold",
            "pb-6",
            "text-white",
            "font-serif",
          ])}
        >
          Business Lending Partners, Getting Your Business{"  "}
          Objectives Funded
        </h1>
        <p className={clsx(["italic font-semibold", "text-white"])}>
          Get connected with the right funding partner for your capital needs
          with V Financials Sourcing&apos;s vetted lender network, hassle-free
          and with no upfront fees.
        </p>
        <button
          className={clsx([
            "bg-white",
            "text-black",
            "px-5",
            "py-3",
            "rounded-md",
            "mt-6",
            "text-xl",
          ])}
        >
          Get Started Today
        </button>
        <div className={clsx(["flex", "justify-center", "py-6"])}>
          <div
            className={clsx([
              "relative",
              "h-96",
              "w-96",
              "hidden",
            ])}
          >
            <Transition
              show={show}
              enter="transition-opacity duration-1000"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="transition-opacity duration-1000"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Image
                className={clsx(["absolute inset-0 w-full h-full"])}
                src="/dark.png"
                alt="test"
                fill={true}
              />
            </Transition>
            <Image
              className={clsx(["absolute inset-0 w-full h-full"])}
              src={"/light.svg"}
              alt="test"
              fill={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
