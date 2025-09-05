"use client";

import {
  BarChart,
  Calendar,
  Home,
  Notebook,
  Settings,
  Users,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Notifications } from "../notifications";
import { DashboardMobileMenu } from "./dashboard-mobile-menu";

const navLinks = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: <Home className="h-4 w-4" />,
  },
  {
    href: "/dashboard/agendamentos",
    label: "Agendamentos",
    icon: <Calendar className="h-4 w-4" />,
  },
  {
    href: "/dashboard/clientes",
    label: "Clientes",
    icon: <Users className="h-4 w-4" />,
  },
  {
    href: "/dashboard/pagamentos",
    label: "Pagamentos",
    icon: <Wallet className="h-4 w-4" />,
  },
  {
    href: "/dashboard/relatorios",
    label: "Relatórios",
    icon: <BarChart className="h-4 w-4" />,
  },
  {
    href: "/dashboard/configuracoes",
    label: "Configurações",
    icon: <Settings className="h-4 w-4" />,
  },
];

export function DashboardHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
      <nav className="hidden flex-col gap-6 font-medium text-lg md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
        <Link
          className="flex items-center gap-2 font-semibold text-lg md:text-base"
          href="/dashboard"
        >
          <Notebook className="h-6 w-6 text-foreground" />
          <span className="sr-only">DiaryFy</span>
        </Link>
        {navLinks.map((link) => (
          <Link
            className={cn(
              "transition-colors hover:text-foreground",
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

      <DashboardMobileMenu navLinks={navLinks} pathname={pathname} />

      <div className="flex w-full items-center justify-end gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <Notifications />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="rounded-full" size="icon" variant="secondary">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  data-ai-hint="person face"
                  src="https://picsum.photos/id/64/100/100"
                />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <span className="sr-only">Toggle user menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Configurações</DropdownMenuItem>
            <DropdownMenuItem>Suporte</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Sair</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
