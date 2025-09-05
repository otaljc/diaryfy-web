import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-border/40 border-t px-6 md:px-0">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-8 md:flex-row">
        <Link className="mr-6 flex items-center space-x-2" href="/">
          <span className="font-bold font-headline text-lg">DiaryFy</span>
        </Link>
        <p className="text-center text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} DiaryFy. Todos os direitos
          reservados.
        </p>
        <div className="flex gap-4">
          <Link
            className="text-muted-foreground text-sm hover:text-foreground"
            href="#"
          >
            Termos
          </Link>
          <Link
            className="text-muted-foreground text-sm hover:text-foreground"
            href="#"
          >
            Privacidade
          </Link>
        </div>
      </div>
    </footer>
  );
}
