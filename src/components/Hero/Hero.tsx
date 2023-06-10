import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/newUi/button";
import LogoSvg from "@/components/Hero/LogoSvg";
import Link from "next/link";
import { scrollToElement } from "@/components/TopBar";

export default function Hero() {
  return (
    <div className={cn(["bg-hero bg-cover bg-center"])}>
      <div className={cn(["bg-black/60 py-20", "flex justify-center"])}>
        <div
          className={cn([
            "text-center",
            "py-12",
            "max-w-2xl",
            "px-4",
            "flex",
            "flex-col",
            "items-center",
          ])}
        >
          <LogoSvg className={cn(["fill-white", "pb-12", "max-w-md"])} />
          <h1 className={cn(["italic font-semibold", "text-2xl"])}>
            Connect with the right funding partner for your capital needs.
          </h1>
          <h1 className={cn(["italic font-semibold", "text-2xl", "pb-12"])}>
            Vetted lender network, hassle-free and with no upfront fees.
          </h1>
          <Link
            href="#apply"
            onClick={(e) => {
              scrollToElement(e, "apply", 80);
            }}
          >
            <Button size={"lg"} className={cn(["text-2xl"])}>
              Get Started Today
            </Button>
          </Link>
          <div className={cn(["flex", "justify-center", "py-6"])}>
            <div
              className={cn([
                "relative",
                "h-96",
                "w-96",
                "hidden",
              ])}
            >
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
