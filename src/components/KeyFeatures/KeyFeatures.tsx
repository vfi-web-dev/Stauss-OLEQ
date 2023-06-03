import { cn } from "@/lib/utils";
import clsx from "clsx";
import {
  BanknoteIcon,
  CheckIcon,
  ClockIcon,
  HardHatIcon,
  ReceiptIcon,
  UsersIcon,
} from "lucide-react";
import * as React from "react";

export default function KeyFeatures() {
  return (
    <div className={clsx(["max-w-3xl", "mx-auto", "pb-24"])}>
      <h1
        className={clsx([
          "text-5xl",
          "font-semibold font-serif",
          "text-center",
          "pb-12",
        ])}
      >
        What Sets{" "}
        <span className={clsx(["text-blue-700"])}>
          Us {" "}
        </span>
        Apart
      </h1>
      <div className="divide-y divide-gray-200 overflow-hidden rounded-lg bg-gray-200  sm:grid sm:grid-cols-2 sm:gap-px sm:divide-y-0  drop-shadow-lg">
        {keyFeatures.map((feature, featureIdx) => (
          <div
            key={feature.title}
            className={cn(clsx(
              featureIdx === 0
                ? "rounded-tl-lg rounded-tr-lg sm:rounded-tr-none"
                : "",
              featureIdx === 1 ? "sm:rounded-tr-lg" : "",
              featureIdx === keyFeatures.length - 2 ? "sm:rounded-bl-lg" : "",
              featureIdx === keyFeatures.length - 1
                ? "rounded-bl-lg rounded-br-lg sm:rounded-bl-none"
                : "",
              "group relative bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500",
            ))}
          >
            <div>
              <span
                className={cn(
                  clsx(
                    feature.iconBackground,
                    feature.iconForeground,
                    "inline-flex rounded-lg p-3 ring-4 ring-white",
                  ),
                )}
              >
                <feature.icon className="h-6 w-6" aria-hidden="true" />
              </span>
            </div>
            <div className="mt-8">
              <h3 className="text-base font-semibold leading-6 text-gray-900">
                <span className="absolute inset-0" aria-hidden="true" />
                {feature.title}
              </h3>
              <p className="mt-2 text-lg text-gray-500">
                {feature.content}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const keyFeatures = [
  {
    title: "",
    content: "Non-Dilutive debt financing",
    icon: UsersIcon,
    iconForeground: "text-sky-700",
    iconBackground: "bg-sky-50",
  },
  {
    title: "",
    content: "Funding abilities in the United States and Canada",
    icon: CheckIcon,
    iconForeground: "text-purple-700",
    iconBackground: "bg-purple-50",
  },
  {
    title: "",
    content:
      "Our direct lenders provide funding for New & Used Equipment in virtually all industries",
    icon: ClockIcon,
    iconForeground: "text-teal-700",
    iconBackground: "bg-teal-50",
  },
  {
    title: "",
    content:
      "Diversify your lending resources with independent direct lenders that provide great flexibility and can finance all types of assets",
    icon: HardHatIcon,
    iconForeground: "text-indigo-700",
    iconBackground: "bg-indigo-50",
  },
  {
    title: "",
    content:
      "Connect with direct lenders that have been leading in their respective markets and industries for over 30 years",
    icon: BanknoteIcon,
    iconForeground: "text-yellow-700",
    iconBackground: "bg-yellow-50",
  },
  {
    title: "",
    content:
      "We vet the lending source so you don't have to. Connect with a trusted direct funding source for your one-off needs or for a long-term partnership",
    icon: ReceiptIcon,
    iconForeground: "text-rose-700",
    iconBackground: "bg-rose-50",
  },
];
