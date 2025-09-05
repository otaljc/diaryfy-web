/** biome-ignore-all lint/style/noMagicNumbers: silence */
"use client";

import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

const data = [
  { month: "Jan", total: Math.floor(Math.random() * 100) + 50 },
  { month: "Fev", total: Math.floor(Math.random() * 100) + 60 },
  { month: "Mar", total: Math.floor(Math.random() * 100) + 70 },
  { month: "Abr", total: Math.floor(Math.random() * 100) + 80 },
  { month: "Mai", total: Math.floor(Math.random() * 100) + 90 },
  { month: "Jun", total: Math.floor(Math.random() * 100) + 100 },
  { month: "Jul", total: Math.floor(Math.random() * 100) + 110 },
  { month: "Ago", total: Math.floor(Math.random() * 100) + 120 },
  { month: "Set", total: Math.floor(Math.random() * 100) + 130 },
  { month: "Out", total: Math.floor(Math.random() * 100) + 140 },
  { month: "Nov", total: Math.floor(Math.random() * 100) + 150 },
  { month: "Dez", total: Math.floor(Math.random() * 100) + 160 },
];

const chartConfig = {
  total: {
    label: "Total",
  },
};

export function CustomersChart() {
  return (
    <ChartContainer className="h-[350px] w-full" config={chartConfig}>
      <BarChart
        data={data}
        margin={{ top: 5, right: 20, left: -10, bottom: 0 }}
      >
        <CartesianGrid
          stroke="hsl(var(--border))"
          strokeDasharray="3 3"
          vertical={false}
        />
        <XAxis
          axisLine={false}
          dataKey="month"
          fontSize={12}
          stroke="hsl(var(--muted-foreground))"
          tickLine={false}
        />
        <YAxis
          axisLine={false}
          fontSize={12}
          stroke="hsl(var(--muted-foreground))"
          tickFormatter={(value) => `${value}`}
          tickLine={false}
        />
        <Tooltip
          content={<ChartTooltipContent hideLabel />}
          cursor={{ fill: "hsl(var(--accent))" }}
        />
        <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}
