import clsx from "clsx";

export default function Footer() {
  return (
    <footer className={clsx(["bg-sky-950", "mt-16"])}>
      <div className={clsx(["max-w-3xl", "mx-auto"])}>
        <div
          className={clsx([
            "py-3",
            "text-sm",
            "text-sky-50",
            "flex",
            "justify-between",
          ])}
        >
          <p>Copyright © 2023 V Financial Sourcing. All Rights Reserved.</p>
          <p>support@email.test.com</p>
        </div>
      </div>
    </footer>
  );
}
