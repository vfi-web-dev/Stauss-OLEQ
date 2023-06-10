import { cn } from "@/lib/utils";
import Image from "next/image";
import * as React from "react";

export default function KeyFeatures() {
  return (
    <div className={cn(["flex", "justify-center", "px-8"])}>
      <div className={cn(["max-w-2xl", "pb-12"])}>
        <h1
          className={cn([
            "text-5xl",
            "font-semibold font-serif",
            "text-center",
            "pb-12",
          ])}
        >
          What Sets{" "}
          <span className={cn(["text-sky-600"])}>
            Us {" "}
          </span>
          Apart
        </h1>
        <div className={cn([])}>
          {keyFeatures.map((feature, index) => (
            <div
              className={cn([
                "grid",
                "grid-cols-4",
                "sm:gap-24",
                "gap-6",
                "items-center",
                "text-center",
                "sm:text-left",
                "pb-12",
                "sm:pb-0",
              ])}
              key={feature.content}
            >
              <div
                className={cn([
                  "h-36",
                  "w-48",
                  "relative",
                  "sm:col-span-1",
                  "col-span-4",
                  "justify-self-center",
                ])}
              >
                <Image
                  src={feature.src}
                  fill
                  alt="computer"
                />
              </div>
              <h2
                className={cn([
                  "col-span-4 sm:col-span-3",
                  "text-2xl",
                  index % 2 === 0 && "sm:order-first",
                ])}
              >
                {feature.content}
              </h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const keyFeatures = [
  {
    content: "Non-Dilutive debt financing in the United States and Canada",
    src: "/computer.png",
  },
  {
    content:
      "Our direct lenders provide funding for New & Used Equipment in virtually all industries",
    src: "/network.png",
  },
  {
    content:
      "Diversify your lending resources with independent direct lenders that provide great flexibility and can finance all types of assets",
    src: "/factory.png",
  },
  {
    content:
      "Connect with direct lenders that have been leading in their respective markets and industries for over 30 years",
    src: "/tablet.png",
  },
  // {
  //   content:
  //     "We vet the lending source so you don't have to. Connect with a trusted direct funding source for your one-off needs or for a long-term partnership",
  //   src: "/computer.png",
  // },
];
