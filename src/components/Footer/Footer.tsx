import clsx from "clsx";

export default function Footer() {
  return (
    <footer className={clsx(["bg-teal-600"])}>
      <div className={clsx(["max-w-3xl", "mx-auto"])}>
        <div
          className={clsx([
            "py-3",
            "text-xs",
            "text-sky-50",
            "flex",
            "justify-between",
          ])}
        >
          <p>Copyright © 2023 Grow Lending. All Rights Reserved.</p>
          <p>support@email.test.com</p>
        </div>
      </div>
    </footer>
  );
}
