import { Disclosure } from "@headlessui/react";
import { MenuIcon, XCircleIcon } from "lucide-react";
import clsx from "clsx";
import Link from "next/link";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "FAQs", href: "/#faqs" },
  // { name: "Testimonials", href: "/#testimonials" },
];

export default function TopBar() {
  return (
    <>
      <div className="min-h-full">
        <Disclosure as="nav" className="border-b border-gray-200 bg-white">
          {({ open }) => (
            <>
              <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 justify-between">
                  <div className="flex justify-evenly">
                    <div className="flex flex-shrink-0 items-center">
                      <Link
                        href={"/#apply"}
                        className={clsx([
                          "rounded-full",
                          "bg-sky-600",
                          "px-3",
                          "py-1",
                          "text-xs",
                          "text-white",
                          "hover:text-white",
                          "focus:outline-none",
                          "focus:ring-2",
                          "focus:ring-sky-500",
                          "focus:ring-offset-2",
                          "sm:hidden",
                        ])}
                      >
                        GET STARTED
                      </Link>
                    </div>
                    <div
                      className={clsx([
                        "sticky",
                        "top-0",
                        "hidden",
                        "sm:-my-px",
                        "sm:ml-6",
                        "sm:flex",
                        "sm:space-x-8",
                        "sm:justify-between",
                      ])}
                    >
                      <div className={clsx(["flex", "items-center"])}>
                        <h1 className={clsx(["font-semibold", "text-2xl"])}>
                          V Financial Sourcing
                        </h1>
                      </div>
                      {navigation.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className={clsx(
                            "border-transparent",
                            "text-gray-500",
                            "hover:border-gray-300",
                            "hover:text-gray-700",
                            "inline-flex",
                            "items-center",
                            "border-b-2",
                            "px-1",
                            "pt-1",
                            "text-sm",
                            "font-medium",
                          )}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className={clsx(["flex", "items-center", "sm:hidden"])}>
                    <h1 className={clsx(["font-semibold", "text-2xl"])}>
                      V Financial Sourcing
                    </h1>
                  </div>
                  <div className="hidden sm:ml-6 sm:flex sm:items-center">
                    <Link
                      href={"/#apply"}
                      className={clsx([
                        "rounded-full",
                        "bg-sky-600",
                        "px-3",
                        "py-1",
                        "text-xs",
                        "text-white",
                        "hover:text-white",
                        "focus:outline-none",
                        "focus:ring-2",
                        "focus:ring-sky-500",
                        "focus:ring-offset-2",
                      ])}
                    >
                      GET STARTED
                    </Link>
                  </div>
                  <div className="-mr-2 flex items-center sm:hidden">
                    <Disclosure.Button
                      className={clsx([
                        "inline-flex",
                        "items-center",
                        "justify-center",
                        "rounded-md",
                        "bg-white",
                        "p-2",
                        "text-gray-400",
                        "hover:bg-neutral-50",
                        "hover:text-gray-500",
                        "focus:outline-none",
                        "focus:ring-2",
                        "focus:ring-sky-500",
                        "focus:ring-offset-2",
                      ])}
                    >
                      <span className="sr-only">Open main menu</span>
                      {open
                        ? (
                          <XCircleIcon
                            className="block h-6 w-6"
                            aria-hidden="true"
                          />
                        )
                        : (
                          <MenuIcon
                            className="block h-6 w-6"
                            aria-hidden="true"
                          />
                        )}
                    </Disclosure.Button>
                  </div>
                </div>
              </div>

              <Disclosure.Panel className="sm:hidden">
                <div className="space-y-1 border-t pb-3 pt-2">
                  {navigation.map((item) => (
                    <Disclosure.Button key={item.name}>
                      <Link
                        className={clsx(
                          "border-transparent",
                          "text-sky-900",
                          "hover:border-sky-300",
                          "hover:bg-sky-50",
                          "hover:text-sky-600",
                          "block",
                          "border-l-4",
                          "py-2",
                          "pl-3",
                          "pr-4",
                          "text-base",
                          "font-medium",
                        )}
                        href={item.href}
                      >
                        {item.name}
                      </Link>
                    </Disclosure.Button>
                  ))}
                </div>
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      </div>
    </>
  );
}
