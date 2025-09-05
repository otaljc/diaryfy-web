import {
  Calendar,
  Clock,
  Cog,
  HandCoins,
  Mail,
  MessageSquareWarning,
  Users,
  XCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const WithoutDiaryFy = [
  {
    icon: <MessageSquareWarning className="h-6 w-6 text-amber-600" />,
    title: "Comunicação Fragmentada",
    description:
      "Troca de mensagens e ligações sem fim para encontrar um horário.",
  },
  {
    icon: <Calendar className="h-6 w-6 text-blue-600" />,
    title: "Agenda Manual",
    description: "Risco de erros, rasuras e agendamentos duplicados no papel.",
  },
  {
    icon: <Mail className="h-6 w-6 text-red-600" />,
    title: "Lembretes Manuais",
    description:
      "Esforço manual para enviar confirmações e lembretes para cada cliente.",
  },
  {
    icon: <XCircle className="h-6 w-6 text-destructive" />,
    title: "Altas Taxas de 'No-Show'",
    description:
      "Clientes esquecem o horário e não comparecem, gerando prejuízo.",
  },
];

const WithDiaryFy = [
  {
    icon: <Cog className="h-6 w-6 text-amber-600" />,
    title: "Configure sua Agenda",
    description: "Defina seus serviços e horários de atendimento em minutos.",
  },
  {
    icon: <Users className="h-6 w-6 text-blue-600" />,
    title: "Compartilhe seu Link",
    description: "Seus clientes veem sua disponibilidade em tempo real.",
  },
  {
    icon: <Clock className="h-6 w-6 text-pink-600" />,
    title: "Agendamento 24/7",
    description:
      "Receba reservas online a qualquer hora, mesmo fora do expediente.",
  },
  {
    icon: <HandCoins className="h-6 w-6 text-emerald-600" />,
    title: "Reduza Faltas e Ganhe Tempo",
    description:
      "Lembretes automáticos e gestão simplificada para você focar no que importa.",
  },
];

export function HowItWorks() {
  return (
    <section className="px-6 py-10 md:px-0 md:py-16" id="como-funciona">
      <div className="container mx-auto">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-bold font-headline text-3xl md:text-4xl">
            Compare o antes e depois
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Veja como o DiaryFy transforma a complexidade da gestão de
            agendamentos em um processo simples e automatizado.
          </p>
        </div>

        <Tabs className="w-full" defaultValue="with">
          <div className="mb-8 flex justify-center">
            <TabsList className="grid w-80 grid-cols-2">
              <TabsTrigger value="without">Sem DiaryFy</TabsTrigger>
              <TabsTrigger value="with">Com DiaryFy</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="without">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
              {WithoutDiaryFy.map((item) => (
                <FlowCard isWithDiaryFy={false} item={item} key={item.title} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="with">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
              {WithDiaryFy.map((item) => (
                <FlowCard isWithDiaryFy={true} item={item} key={item.title} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

type FlowCardProps = {
  item: {
    icon: React.ReactNode;
    title: string;
    description: string;
  };
  isWithDiaryFy: boolean;
};

function FlowCard({ item, isWithDiaryFy }: FlowCardProps) {
  return (
    <div className="flex">
      <Card
        className={cn(
          "flex w-full flex-col text-left shadow-sm transition-shadow hover:shadow-md",
          isWithDiaryFy ? "border-primary/30" : "border-gray-200"
        )}
      >
        <CardContent className="flex flex-grow flex-col items-start gap-4 p-4">
          <div
            className={cn(
              "flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg",
              isWithDiaryFy ? "bg-gray-100" : "bg-gray-100"
            )}
          >
            {item.icon}
          </div>
          <div className="flex flex-col">
            <h4 className="font-semibold text-foreground">{item.title}</h4>
            <p className="mt-1 text-muted-foreground text-sm">
              {item.description}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
