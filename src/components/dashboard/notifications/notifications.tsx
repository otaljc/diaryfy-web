/** biome-ignore-all lint/suspicious/noArrayIndexKey: silence */
"use client";

import { Bell, CheckCheck, Gift } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const notifications = [
  {
    icon: <Gift className="h-6 w-6 text-primary" />,
    title: "Nova funcionalidade! 🎉",
    description:
      "Agora você pode integrar seu calendário do Google para uma sincronização perfeita.",
    date: "2 dias atrás",
    read: false,
  },
  {
    icon: <CheckCheck className="h-6 w-6 text-green-500" />,
    title: "Seu plano foi atualizado",
    description:
      "Você agora está no plano Premium. Aproveite todos os recursos exclusivos!",
    date: "1 semana atrás",
    read: true,
  },
  {
    icon: <CheckCheck className="h-6 w-6 text-green-500" />,
    title: "Novo login na sua conta",
    description:
      "Detectamos um novo login em sua conta de um dispositivo no Rio de Janeiro, Brasil.",
    date: "2 semanas atrás",
    read: true,
  },
];

export function Notifications() {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="relative rounded-full" size="icon" variant="ghost">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              className="-top-1 -right-1 absolute h-4 w-4 justify-center p-0 text-xs"
              variant="destructive"
            >
              {unreadCount}
            </Badge>
          )}
          <span className="sr-only">Toggle notifications</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[350px] p-0 md:w-[400px]">
        <Tabs className="w-full" defaultValue="inbox">
          <div className="border-b p-4">
            <h3 className="font-semibold text-lg">Notificações</h3>
          </div>
          <TabsList className="grid w-full grid-cols-2 rounded-none border-b">
            <TabsTrigger value="inbox">Caixa de Entrada</TabsTrigger>
            <TabsTrigger value="archived">Arquivadas</TabsTrigger>
          </TabsList>
          <TabsContent value="inbox">
            <ScrollArea className="h-[300px]">
              <div className="flex flex-col">
                {notifications.map((item, index) => (
                  <div
                    className={`flex items-start gap-4 border-b p-4 ${item.read ? "" : "bg-blue-50/50"}`}
                    key={index}
                  >
                    <div className="mt-1">{item.icon}</div>
                    <div className="flex-1">
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-muted-foreground text-sm">
                        {item.description}
                      </p>
                      <p className="mt-2 text-muted-foreground text-xs">
                        {item.date}
                      </p>
                    </div>
                    {!item.read && (
                      <div className="mt-2 h-2.5 w-2.5 rounded-full bg-primary" />
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
            <div className="border-t p-2">
              <Button className="w-full" variant="outline">
                Marcar todas como lidas
              </Button>
            </div>
          </TabsContent>
          <TabsContent value="archived">
            <div className="flex h-[300px] items-center justify-center text-muted-foreground">
              <p>Nenhuma notificação arquivada.</p>
            </div>
          </TabsContent>
        </Tabs>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
