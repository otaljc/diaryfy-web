"use client";

import { Menu, Notebook } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type DashboardMobileMenuProps = {
  pathname: string;
  navLinks: {
    href: string;
    label: string;
  }[];
};

export function DashboardMobileMenu({
  pathname,
  navLinks,
}: DashboardMobileMenuProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button className="shrink-0 md:hidden" size="icon" variant="outline">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="p-4" side="left">
        <SheetTitle className="sr-only">Abrir menu de navegação</SheetTitle>

        <SheetDescription className="sr-only">
          Navegue entre as diferentes seções do painel
        </SheetDescription>

        <nav className="grid gap-6 font-medium text-lg">
          <Link
            className="flex items-center gap-2 font-semibold text-lg"
            href="/"
          >
            <Notebook className="h-6 w-6 text-foreground" />
            <span className="sr-only">DiaryFy</span>
          </Link>
          {navLinks.map((link) => (
            <Link
              className={cn(
                "hover:text-foreground",
                pathname === link.href
                  ? "text-foreground"
                  : "text-muted-foreground"
              )}
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
