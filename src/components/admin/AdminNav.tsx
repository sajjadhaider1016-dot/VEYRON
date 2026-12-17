"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, FolderKanban, Package, FileText, Settings, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, admin: false },
  { href: "/admin/leads", label: "Leads", icon: Users, admin: true },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban, admin: false },
  { href: "/admin/products", label: "Products", icon: Package, admin: false },
  { href: "/admin/insights", label: "Insights", icon: FileText, admin: false },
  { href: "/admin/settings", label: "Settings", icon: Settings, admin: true },
  { href: "/admin/account", label: "Account", icon: UserRound, admin: false },
];

export function AdminNav({ isAdmin }: { isAdmin: boolean }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin">
      <ul className="flex gap-1 overflow-x-auto lg:flex-col">
        {items
          .filter((i) => isAdmin || !i.admin)
          .map((i) => {
            const active = i.href === "/admin" ? pathname === "/admin" : pathname.startsWith(i.href);
            const Icon = i.icon;
            return (
              <li key={i.href}>
                <Link
                  href={i.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 whitespace-nowrap rounded-md px-3 py-2 text-[0.9rem] transition-colors",
                    active ? "bg-white/10 text-fg" : "text-fg-muted hover:bg-white/5 hover:text-fg",
                  )}
                >
                  <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
                  {i.label}
                </Link>
              </li>
            );
          })}
      </ul>
    </nav>
  );
}
