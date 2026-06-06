"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, LayoutDashboard, PlusCircle } from "lucide-react";

import { cn } from "@/lib/utils";

export const dashboardNavItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/create-assignment", label: "Create Assignment", icon: PlusCircle },
] as const;

interface SidebarNavProps {
  onNavigate?: () => void;
}

export function SidebarNav({ onNavigate }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-1 flex-col gap-1 p-4">
      {dashboardNavItems.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href;

        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            )}
          >
            <Icon className="size-4 shrink-0" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

interface SidebarBrandProps {
  className?: string;
}

export function SidebarBrand({ className }: SidebarBrandProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 border-b border-sidebar-border px-6 py-5",
        className,
      )}
    >
      <div className="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
        <FileText className="size-4" />
      </div>
      <span className="text-lg font-semibold tracking-tight">Veda AI</span>
    </div>
  );
}

export function SidebarContent({ onNavigate }: SidebarNavProps) {
  return (
    <>
      <SidebarBrand />
      <SidebarNav onNavigate={onNavigate} />
    </>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground md:flex">
      <SidebarContent />
    </aside>
  );
}
