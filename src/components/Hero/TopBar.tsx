import { buttonVariants } from "@/components/ui/Button";
import clsx from "clsx";
import Link from "next/link";

const links = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Apply",
    href: "/#apply",
  },
  {
    name: "How It Works",
    href: "/#how-it-works",
  },
  {
    name: "FAQs",
    href: "/#faq",
  },
  {
    name: "Testimonials",
    href: "/#testimonials",
  },
];

export default function TopBar() {
  return (
    <div className={clsx(["px-4", "max-w-4xl", "mx-auto", "py-4"])}>
      <div className={clsx(["flex", "justify-between", "items-center"])}>
        <div>Logo</div>
        <ol className={clsx(["flex", "space-x-10"])}>
          {links.map((link) => (
            <li key={link.name}>
              <Link href={link.href} className={clsx(["text-xl"])}>
                {link.name}
              </Link>
            </li>
          ))}
        </ol>
        <div>
          <Link href={"/#application"} className={buttonVariants()}>
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
}
