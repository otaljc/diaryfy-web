/** biome-ignore-all lint/style/noMagicNumbers: silence */
"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

const data = [
  { month: "Jan", total: Math.floor(Math.random() * 200) + 100 },
  { month: "Fev", total: Math.floor(Math.random() * 200) + 150 },
  { month: "Mar", total: Math.floor(Math.random() * 200) + 200 },
  { month: "Abr", total: Math.floor(Math.random() * 200) + 250 },
  { month: "Mai", total: Math.floor(Math.random() * 200) + 220 },
  { month: "Jun", total: Math.floor(Math.random() * 200) + 300 },
  { month: "Jul", total: Math.floor(Math.random() * 200) + 280 },
  { month: "Ago", total: Math.floor(Math.random() * 200) + 350 },
  { month: "Set", total: Math.floor(Math.random() * 200) + 320 },
  { month: "Out", total: Math.floor(Math.random() * 200) + 400 },
  { month: "Nov", total: Math.floor(Math.random() * 200) + 380 },
  { month: "Dez", total: Math.floor(Math.random() * 200) + 450 },
];

const chartConfig = {
  total: {
    label: "Total",
  },
};

export function AppointmentsChart() {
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
          content={<ChartTooltipContent hideLabel />}
          cursor={{
            stroke: "var(--primary)",
            strokeWidth: 2,
            strokeDasharray: "3 3",
          }}
        />
        <Line
          activeDot={{ r: 6, fill: "var(--primary)" }}
          dataKey="total"
          dot={{
            r: 4,
            fill: "var(--primary)",
            stroke: "var(--background)",
            strokeWidth: 2,
          }}
          stroke="var(--primary)"
          strokeWidth={2}
          type="monotone"
        />
      </LineChart>
    </ChartContainer>
  );
}
