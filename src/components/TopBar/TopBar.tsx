import Link from "next/link";
import * as R from "react";
import { cn } from "@/lib/utils";
import WhiteNameSVG from "@/components/WhiteNameSVG/WhiteNameSVG";
import { buttonVariants } from "@/components/newUi/button";
import LogoSvg from "@/components/LogoSvg";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "FAQs", href: "/#faqs" },
];

export default function TopBar() {
  const [scrollY, setScrollY] = R.useState(0);

  R.useEffect(() => {
    window.addEventListener("scroll", () => setScrollY(window.scrollY));

    return () => {
      window.removeEventListener("scroll", () => setScrollY(window.scrollY));
    };
  }, []);

  return (
    <div>
      <nav
        className={cn([
          "fixed",
          "w-full",
          "top-0",
          "z-50",
          scrollY > 10 && "bg-gray-800 shadow-md",
          "transition-colors",
          "duration-300",
          "flex",
          "sm:justify-evenly",
          "justify-between",
          "items-center",
          "h-16",
          "px-4",
        ])}
      >
        <LogoSvg className={cn(["fill-white", "h-7", "sm:hidden"])} />
        <WhiteNameSVG
          className={cn(["fill-white", "h-7", "hidden", "sm:block"])}
        />
        <div className={cn(["hidden", "sm:block"])}>
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "border-transparent",
                "hover:border-gray-300",
                "hover:text-gray-700",
                "inline-flex",
                "items-center",
                "border-b-2",
                "px-4",
                "pt-1",
                "font-semibold",
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <Link
          href={"/#apply"}
          className={buttonVariants({
            size: "sm",
            className: cn(["hidden", "sm:flex"]),
          })}
        >
          GET STARTED
        </Link>
        <WhiteNameSVG
          className={cn(["fill-white", "h-7", "sm:hidden"])}
        />
      </nav>
    </div>
  );
}
