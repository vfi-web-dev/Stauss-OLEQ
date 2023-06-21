import clsx from "clsx";

export default function Footer() {
  return (
    <footer
      className={clsx([
        "bg-sky-950",
        "mt-16",
        "flex",
        "justify-center",
        "px-8",
      ])}
    >
      <div className={clsx(["max-w-3xl", "px-8"])}>
        <div
          className={clsx([
            "py-3",
            "text-xs",
            "flex",
            "justify-between",
          ])}
        >
          <p>Copyright © 2023 V Financial Sourcing. All Rights Reserved.</p>
          <p>support@vfin.com</p>
        </div>
      </div>
    </footer>
  );
}
