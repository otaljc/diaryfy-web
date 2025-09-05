import Image from "next/image";
import dashboardImage from "@/../public/dashboard-image.avif"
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
            <a href="#cta">Entrar na lista de espera</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#planos">Ver planos</a>
          </Button>
        </div>
       
          <Image
            alt="DiaryFy Dashboard Mockup"
            className="rounded-lg aspect-video object-contain mt-12"
            priority
            fetchPriority="high"
            src={dashboardImage}
            blurDataURL={dashboardImage.blurDataURL}
            quality={100}
            width={1920}
            height={1080}
          />
    
      </div>
    </main>
  );
}
