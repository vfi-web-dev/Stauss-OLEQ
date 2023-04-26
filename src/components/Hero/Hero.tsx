import React from "react";
import clsx from "clsx";
import TopBar from "@/components/Hero/TopBar";
import ImageSvg from "@/components/Hero/ImageSvg";

export default function Hero() {
  return (
    <div className={clsx(["bg-gradient-to-b from-teal-50 to-teal-100"])}>
      <TopBar />
      <div className={clsx(["text-center", "py-12", "max-w-2xl", "mx-auto"])}>
        <h1 className={clsx(["text-4xl", "font-semibold", "pb-6"])}>
          <span className={clsx(["text-sky-600"])}>Business</span> Lending
          Partners, Getting Your Business
          <span className={clsx(["text-green-600"])}> Objectives Funded</span>
        </h1>
        <p>
          Our goal is to give our lender partners the ability to unify data and
          insights to accelerate the growth of new-age businesses. With
          dedicated support and many partnership options, we are here to build
          something brilliant together with you.
        </p>
        <button
          className={clsx([
            "bg-sky-600",
            "text-white",
            "px-4",
            "py-2",
            "rounded-md",
            "mt-6",
          ])}
        >
          Get Funded Today
        </button>
        <div className={clsx(["flex", "justify-center"])}>
          <ImageSvg />
        </div>
      </div>
    </div>
  );
}
