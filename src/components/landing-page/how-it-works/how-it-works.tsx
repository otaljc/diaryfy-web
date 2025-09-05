import { CalendarCheck, LineChart, UserPlus, Users } from "lucide-react";
import type { ReactElement } from "react";

type Step = {
  step: number;
  title: string;
  description: string;
  icon: ReactElement;
};

const steps: Step[] = [
  {
    step: 1,
    title: "Cadastre-se em minutos",
    description:
      "Crie sua conta e personalize seu negócio com sua logo, cores e serviços.",
    icon: <UserPlus className="h-8 w-8" />,
  },
  {
    step: 2,
    title: "Adicione sua equipe",
    description:
      "Configure os horários de cada profissional e defina as permissões de acesso.",
    icon: <Users className="h-8 w-8" />,
  },
  {
    step: 3,
    title: "Receba agendamentos",
    description:
      "Seus clientes reservam online sem complicações, 24 horas por dia, 7 dias por semana.",
    icon: <CalendarCheck className="h-8 w-8" />,
  },
  {
    step: 4,
    title: "Acompanhe relatórios",
    description:
      "Veja dados, cresça e tome decisões melhores com insights sobre seu negócio.",
    icon: <LineChart className="h-8 w-8" />,
  },
];

export function HowItWorks() {
  return (
    <section className="px-6 py-10 md:px-0 md:py-16" id="como-funciona">
      <div className="container mx-auto">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="font-bold font-headline text-3xl md:text-4xl">
            Comece a usar em 4 passos simples
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Configurar sua conta no DiaryFy é rápido e intuitivo. Veja como:
          </p>
        </div>
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div className="relative text-center" key={step.step}>
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                {step.icon}
              </div>
              <h3 className="mb-2 font-bold font-headline text-primary/80 text-xl">
                Passo {step.step}
              </h3>
              <h4 className="mb-2 font-semibold text-foreground text-lg">
                {step.title}
              </h4>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
