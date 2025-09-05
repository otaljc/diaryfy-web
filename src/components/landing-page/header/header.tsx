import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "./mobile-menu";

const navLinks = [
  { href: "#funcionalidades", label: "Funcionalidades" },
  { href: "#planos", label: "Planos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "/login", label: "Login" },
];

const NAV_LINKS_TO_SHOW = 3;

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-border/40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center px-6 md:px-0">
        <div className="mr-4 flex items-center">
          <Link className="mr-6 flex items-center space-x-2" href="/">
            <span className="font-bold font-headline text-lg">DiaryFy</span>
          </Link>
        </div>
        <nav className="hidden items-center space-x-6 font-medium text-sm md:flex">
          {navLinks.slice(0, NAV_LINKS_TO_SHOW).map((link) => (
            <Link
              className="text-foreground/60 transition-colors hover:text-foreground/80"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="hidden items-center space-x-6 font-medium text-sm md:flex">
            <Link
              className="text-foreground/60 transition-colors hover:text-foreground/80"
              href="/login"
            >
              Login
            </Link>
          </nav>
          <Button>Experimente grátis</Button>
          <MobileMenu navLinks={navLinks} />
        </div>
      </div>
    </header>
  );
}
