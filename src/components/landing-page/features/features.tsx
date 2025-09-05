import { BarChart2, Bell, Calendar, Users } from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: <Calendar className="h-8 w-8" />,
    title: "Agendamentos online práticos",
    description:
      "Seus clientes agendam 24/7, sem precisar de uma ligação, diretamente pelo seu site ou redes sociais.",
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: "Gestão de horários da equipe",
    description:
      "Organize as agendas de múltiplos profissionais, serviços e locais em um só painel de controle.",
  },
  {
    icon: <Bell className="h-8 w-8" />,
    title: "Notificações automáticas",
    description:
      "Reduza o não comparecimento com lembretes automáticos via e-mail, WhatsApp e SMS para seus clientes.",
  },
  {
    icon: <BarChart2 className="h-8 w-8" />,
    title: "Relatórios e insights",
    description:
      "Entenda o desempenho do seu negócio com dados detalhados sobre agendamentos, faturamento e clientes.",
  },
];

export function Features() {
  return (
    <section
      className="light-section px-6 py-10 md:px-0 md:py-16"
      id="funcionalidades"
    >
      <div className="container mx-auto">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-bold font-headline text-3xl md:text-4xl">
            Tudo que você precisa, em um só lugar
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Funcionalidades pensadas para simplificar o seu dia a dia e
            impulsionar seu negócio.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card
              className="hover:-translate-y-2 transform border-border/50 transition-all duration-300 hover:border-primary/50"
              key={feature.title}
            >
              <CardHeader>
                <div className="mb-4 text-primary">{feature.icon}</div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription className="pt-2">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
