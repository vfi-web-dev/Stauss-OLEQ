import React from "react";
import clsx from "clsx";
import { MailIcon, PhoneIcon } from "lucide-react";

export default function Footer() {
  return (
    <footer className={clsx(["bg-teal-600"])}>
      <div className={clsx(["max-w-3xl", "mx-auto"])}>
        <div className={clsx(["grid", "grid-cols-2"])}>
          <div
            className={clsx([
              "border-sky-100/60",
              "px-8",
              "py-2",
              "flex",
              "justify-evenly",
              "items-center",
            ])}
          >
            <PhoneIcon
              className={clsx([
                "bg-teal-900",
                "text-green-400",
                "rounded-full",
                "p-4",
                "h-16",
                "w-16",
              ])}
            />
            <div>
              <p className={clsx(["text-xs", "text-sky-100/70"])}>
                Phone Number
              </p>
              <p className={clsx(["font-bold", "text-white", "text-sm"])}>
                (234) 567-8900
              </p>
            </div>
          </div>
          <div
            className={clsx([
              "border-sky-100/60",
              "px-8",
              "py-4",
              "flex",
              "justify-evenly",
              "items-center",
            ])}
          >
            <MailIcon
              className={clsx([
                "bg-teal-900",
                "text-green-400",
                "rounded-full",
                "p-4",
                "h-16",
                "w-16",
              ])}
            />
            <div>
              <p className={clsx(["text-xs", "text-sky-100/70"])}>Email</p>
              <p className={clsx(["font-bold", "text-white", "text-sm"])}>
                info@ourwebsite.com
              </p>
            </div>
          </div>
        </div>
        <div
          className={clsx(["py-3", "text-xs", "text-sky-50", "text-center"])}
        >
          <p>Copyright © 2023 Grow Lending. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
