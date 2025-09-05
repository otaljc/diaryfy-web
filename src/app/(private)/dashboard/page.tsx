import {
  ArrowDown,
  ArrowUp,
  Calendar,
  Percent,
  Users,
  Wallet,
} from "lucide-react";
import { AppointmentsByCollaboratorChart } from "@/components/dashboard/appointments-by-collaborator-chart";
import { AppointmentsChart } from "@/components/dashboard/appointments-chart";
import { CustomersChart } from "@/components/dashboard/customers-chart";
import { UpcomingAppointments } from "@/components/dashboard/upcoming-appointments";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card className="gap-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="font-medium text-lg">
              Clientes Ativos
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="font-bold text-3xl">573</div>
            <p className="mt-2 flex items-center gap-1 text-muted-foreground text-xs">
              <ArrowUp className="h-3 w-3 text-green-500" /> +20.1% em relação
              ao mês passado
            </p>
          </CardContent>
        </Card>
        <Card className="gap-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="font-medium text-lg">Agendamentos</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="font-bold text-3xl">+12,234</div>
            <p className="mt-2 flex items-center gap-1 text-muted-foreground text-xs">
              <ArrowDown className="h-3 w-3 text-red-500" /> -2.5% em relação ao
              mês passado
            </p>
          </CardContent>
        </Card>
        <Card className="gap-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="font-medium text-lg">
              Total Recebido
            </CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="font-bold text-3xl">R$23.150,00</div>
            <p className="mt-2 flex items-center gap-1 text-muted-foreground text-xs">
              <ArrowUp className="h-3 w-3 text-green-500" /> +15.3% em relação
              ao mês passado
            </p>
          </CardContent>
        </Card>
        <Card className="gap-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="font-medium text-lg">
              Comissões a Pagar
            </CardTitle>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="font-bold text-3xl">R$4.630,00</div>
            <p className="mt-2 flex items-center gap-1 text-muted-foreground text-xs">
              <ArrowUp className="h-3 w-3 text-green-500" /> +8.1% em relação ao
              mês passado
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 gap-4 md:gap-8 lg:grid-cols-2">
        <UpcomingAppointments />
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Atendimentos por Colaborador</CardTitle>
            <CardDescription>
              Volume de atendimentos por colaborador nos últimos meses.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AppointmentsByCollaboratorChart />
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 gap-4 md:gap-8 lg:grid-cols-2">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Agendamentos</CardTitle>
            <CardDescription>
              Visão geral dos agendamentos no último ano.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AppointmentsChart />
          </CardContent>
        </Card>
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Novos Clientes</CardTitle>
            <CardDescription>
              Crescimento de clientes no último ano.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CustomersChart />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
