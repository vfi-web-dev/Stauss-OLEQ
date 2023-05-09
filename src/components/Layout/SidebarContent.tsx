import { CheckIcon, FolderIcon, HomeIcon, UsersIcon } from "lucide-react";
import clsx from "clsx";
import { UserButton } from "@clerk/nextjs";
import { useRouter } from "next/router";

const navigation = [
  { name: "Deals", href: "/admin", icon: HomeIcon },
  { name: "Users", href: "/admin/users", icon: UsersIcon },
  { name: "Lenders", href: "/admin/lenders", icon: FolderIcon },
  { name: "Default Tasks", href: "/admin/tasks", icon: CheckIcon },
];

export default function SidebarContent() {
  const { pathname } = useRouter();
  return (
    <>
      <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-slate-100 px-6 pb-2 shadow-lg">
        <div className="flex h-16 shrink-0 items-center">{/* Logo */}</div>
        <nav className="flex flex-1 flex-col">
          <ul role="list" className="flex flex-1 flex-col gap-y-7">
            <li>
              <ul role="list" className="-mx-2 space-y-1">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className={clsx(
                        pathname === item.href
                          ? "text-sky-400"
                          : "hover:bg-slate-200 hover:text-sky-400",
                        "group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6",
                      )}
                    >
                      <item.icon
                        className={clsx(
                          pathname === item.href
                            ? "text-sky-400"
                            : "text-gray-400 group-hover:text-sky-400",
                          "h-6 w-6 shrink-0",
                        )}
                        aria-hidden="true"
                      />
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
            <li className="mt-auto hidden lg:block">
              <UserButton />
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
