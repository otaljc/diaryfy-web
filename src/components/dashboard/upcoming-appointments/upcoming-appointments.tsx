import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const appointments = [
  {
    id: 1,
    collaborator: "Ana",
    client: "João Uriel",
    time: "16:00",
    status: "Pendente",
  },
  {
    id: 2,
    collaborator: "Bruno",
    client: "Maria Clara",
    time: "16:30",
    status: "Pendente",
  },
  {
    id: 3,
    collaborator: "Ana",
    client: "Pedro Henrique",
    time: "17:00",
    status: "Concluído",
  },
  {
    id: 4,
    collaborator: "Carlos",
    client: "Laura Beatriz",
    time: "17:00",
    status: "Cancelado",
  },
  {
    id: 5,
    collaborator: "Bruno",
    client: "Lucas Gabriel",
    time: "17:30",
    status: "Pendente",
  },
];

export function UpcomingAppointments() {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Pendente":
        return "secondary";
      case "Concluído":
        return "default";
      case "Cancelado":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <Card className="lg:col-span-1">
      <CardHeader>
        <CardTitle>Próximos Agendamentos do Dia</CardTitle>
        <CardDescription>Acompanhe os agendamentos de hoje.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Colaborador</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Horário</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appointments.map((appt) => (
              <TableRow key={appt.id}>
                <TableCell>{appt.collaborator}</TableCell>
                <TableCell>{appt.client}</TableCell>
                <TableCell>{appt.time}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={getStatusVariant(appt.status)}>
                    {appt.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
