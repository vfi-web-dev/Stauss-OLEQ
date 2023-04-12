import React from "react";
import clsx from "clsx";

type Props = {
  children: React.ReactNode;
};
export default function Layout({ children }: Props) {
  return (
    <main className={clsx(["bg-slate-800", "min-h-screen", "text-slate-50"])}>
      {children}
    </main>
  );
}
