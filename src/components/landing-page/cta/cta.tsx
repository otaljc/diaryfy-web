import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section className="px-6 py-10 md:px-0 md:py-16">
      <div className="container mx-auto text-center">
        <h2 className="font-bold font-headline text-3xl tracking-tight md:text-4xl">
          Está pronto para simplificar seus agendamentos?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          Junte-se a milhares de negócios que já estão economizando tempo e
          aumentando a satisfação dos clientes com o DiaryFy.
        </p>
        <div className="mt-8">
          <Button asChild size="lg">
            <Link href="/signup">Comece agora grátis</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
