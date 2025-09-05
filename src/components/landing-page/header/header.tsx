import { Menu } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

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
      <div className="container mx-auto flex h-14 items-center">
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
          <Sheet>
            <SheetTrigger asChild>
              <Button className="md:hidden" size="icon" variant="ghost">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[300px] sm:w-[400px]" side="right">
              <div className="flex h-full flex-col">
                <div className="mt-8 flex-grow">
                  <nav className="grid gap-6 font-medium text-lg">
                    {navLinks.map((link) => (
                      <Link
                        className="text-foreground/60 transition-colors hover:text-foreground/80"
                        href={link.href}
                        key={link.href}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
