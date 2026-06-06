"use client";

import { useState } from "react";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Sidebar, SidebarBrand, SidebarContent } from "./sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <header className="flex items-center justify-between border-b bg-background px-4 py-3 md:hidden">
        <SidebarBrand className="border-0 px-0 py-0" />

        <Sheet open={isMobileNavOpen} onOpenChange={setIsMobileNavOpen}>
          <SheetTrigger
            render={<Button variant="outline" size="icon" aria-label="Open menu" />}
          >
            <Menu className="size-4" />
          </SheetTrigger>
          <SheetContent side="left" className="w-72 gap-0 p-0" showCloseButton>
            <SheetTitle className="sr-only">Navigation menu</SheetTitle>
            <SidebarContent onNavigate={() => setIsMobileNavOpen(false)} />
          </SheetContent>
        </Sheet>
      </header>

      <Sidebar />

      <main className="flex-1 overflow-x-hidden">{children}</main>
    </div>
  );
}
