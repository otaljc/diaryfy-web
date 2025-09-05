import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <main className="px-6 py-10 md:px-0 md:py-16">
      <div className="container mx-auto text-center">
        <h1 className="mb-4 font-bold font-headline text-4xl tracking-tighter md:text-6xl">
          Agendamentos inteligentes.
          <br />
          Mais tempo para o que importa.
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
          DiaryFy é a solução moderna para gerenciar agendamentos em qualquer
          negócio de serviços. Fácil, rápido e confiável.
        </p>
        <div className="flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/signup">Criar conta grátis</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#planos">Ver planos</Link>
          </Button>
        </div>
        <div className="mt-12 rounded-xl border-4 border-primary/10 bg-background/30 p-2 shadow-2xl shadow-primary/20 md:mt-16 md:p-4">
          <Image
            alt="DiaryFy Dashboard Mockup"
            className="rounded-lg"
            data-ai-hint="dashboard dark"
            height={675}
            priority
            src="https://picsum.photos/1200/675"
            width={1200}
          />
        </div>
      </div>
    </main>
  );
}
