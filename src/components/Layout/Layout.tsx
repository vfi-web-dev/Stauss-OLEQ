import React from "react";
import clsx from "clsx";
import Sidebar from "@/components/Layout/Sidebar";
import { ToastContainer } from "react-toastify";

type Props = {
  children: React.ReactNode;
};
export default function Layout({ children }: Props) {
  return (
    <>
      <Sidebar />
      <main
        className={clsx([
          "bg-slate-800",
          "min-h-screen",
          "text-slate-50",
          "py-10",
          "lg:pl-72",
        ])}
      >
        <div className={clsx(["px-4", "sm-px-6", "lg:px-8"])}>{children}</div>
      </main>
      <aside>
        <ToastContainer autoClose={4000} />
      </aside>
    </>
  );
}
