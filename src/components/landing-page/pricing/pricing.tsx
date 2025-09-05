import { Check } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const plans = [
  {
    name: "Free",
    price: "R$ 0,00",
    description: "Para quem está começando.",
    popular: false,
    features: [
      "Até 90 agendamentos mensais",
      "1 colaborador",
      "Gestão de horários",
      "Relatórios apenas do dia",
    ],
  },
  {
    name: "Essencial",
    price: "R$ 59,90",
    description: "Para negócios em crescimento.",
    popular: true,
    features: [
      "Até 600 agendamentos mensais",
      "3 colaboradores",
      "Notificações por e-mail",
      "Suporte via WhatsApp",
      "Relatórios diários e semanais",
    ],
  },
  {
    name: "Premium",
    price: "R$ 189,90",
    description: "Para equipes e alta performance.",
    popular: false,
    features: [
      "Até 2000 agendamentos mensais",
      "10 colaboradores",
      "Notificações por e-mail, WhatsApp e SMS",
      "Gestão de pagamentos e comissões",
      "Suporte humanizado",
      "Relatórios mensais detalhados",
    ],
  },
];

export function Pricing() {
  return (
    <section className="px-6 py-10 md:px-0 md:py-16" id="planos">
      <div className="container mx-auto">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-bold font-headline text-3xl md:text-4xl">
            Planos que cabem no seu bolso
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Comece de graça e evolua conforme seu negócio cresce. Sem
            pegadinhas.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <Card
              className={`flex flex-col bg-card ${plan.popular ? "border-primary shadow-lg shadow-primary/20" : ""}`}
              key={plan.name}
            >
              <CardHeader className="relative">
                {plan.popular && (
                  <Badge className="absolute top-[-1rem] right-6">
                    Mais Popular
                  </Badge>
                )}
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="flex items-baseline gap-2 pt-4">
                  <span className="font-bold font-headline text-4xl">
                    {plan.price}
                  </span>
                  {plan.name !== "Free" && (
                    <span className="text-muted-foreground">/mês</span>
                  )}
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li className="flex items-start gap-3" key={feature}>
                      <Check className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  asChild
                  className="w-full"
                  variant={plan.popular ? "default" : "outline"}
                >
                  <Link href="/signup">Assinar agora</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
