import React from "react";
import clsx from "clsx";

type Props = {
  children: React.ReactNode;
};
export default function Layout({ children }: Props) {
  return <div className={clsx([""])}>{children}</div>;
}
