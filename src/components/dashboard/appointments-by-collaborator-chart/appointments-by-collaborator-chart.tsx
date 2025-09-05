"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

const data = [
  { month: "Jan", ana: 45, bruno: 30, carlos: 15, daniela: 25, eduardo: 35 },
  { month: "Fev", ana: 50, bruno: 35, carlos: 20, daniela: 30, eduardo: 40 },
  { month: "Mar", ana: 55, bruno: 40, carlos: 25, daniela: 35, eduardo: 45 },
  { month: "Abr", ana: 60, bruno: 45, carlos: 30, daniela: 40, eduardo: 50 },
  { month: "Mai", ana: 58, bruno: 42, carlos: 28, daniela: 38, eduardo: 48 },
  { month: "Jun", ana: 62, bruno: 50, carlos: 35, daniela: 45, eduardo: 55 },
];

const chartConfig = {
  ana: { label: "Ana", color: "var(--chart-1)" },
  bruno: { label: "Bruno", color: "var(--chart-2)" },
  carlos: { label: "Carlos", color: "var(--chart-3)" },
  daniela: { label: "Daniela", color: "var(--chart-4)" },
  eduardo: { label: "Eduardo", color: "var(--chart-5)" },
};

export function AppointmentsByCollaboratorChart() {
  return (
    <ChartContainer className="h-[350px] w-full" config={chartConfig}>
      <LineChart
        data={data}
        margin={{ top: 5, right: 20, left: -10, bottom: 0 }}
      >
        <CartesianGrid
          stroke="var(--border)"
          strokeDasharray="3 3"
          vertical={false}
        />
        <XAxis
          axisLine={false}
          dataKey="month"
          fontSize={12}
          stroke="var(--muted-foreground)"
          tickLine={false}
        />
        <YAxis
          axisLine={false}
          fontSize={12}
          stroke="var(--muted-foreground)"
          tickFormatter={(value) => `${value}`}
          tickLine={false}
        />
        <Tooltip
          content={<ChartTooltipContent />}
          cursor={{
            stroke: "var(--primary)",
            strokeWidth: 1,
            strokeDasharray: "3 3",
          }}
        />
        <Legend />
        {Object.keys(chartConfig).map((key) => (
          <Line
            dataKey={key}
            dot={false}
            key={key}
            name={chartConfig[key as keyof typeof chartConfig].label}
            stroke={chartConfig[key as keyof typeof chartConfig].color}
            strokeWidth={2}
            type="monotone"
          />
        ))}
      </LineChart>
    </ChartContainer>
  );
}
