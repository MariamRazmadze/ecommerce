"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const chartData = [
  { month: "იანვარი", total: 186, successful: 80 },
  { month: "თებერვალი", total: 305, successful: 200 },
  { month: "მარტი", total: 237, successful: 120 },
  { month: "აპრილი", total: 120, successful: 73 },
  { month: "მაისი", total: 209, successful: 130 },
  { month: "ივნისი", total: 214, successful: 140 },
];

const chartConfig = {
  total: {
    label: "სულ",
    color: "var(--chart-1)",
  },
  successful: {
    label: "წარმატებული",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export function AppBarChart() {
  return (
    <div className="">
      <h1 className="text-lg font-medium mb-6">ჯამური შემოსავალი</h1>
      <ChartContainer config={chartConfig} className="min-h-50 w-full">
        <BarChart accessibilityLayer data={chartData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <YAxis tickLine={false} tickMargin={10} axisLine={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="total" fill="var(--color-total)" radius={4} />
          <Bar dataKey="successful" fill="var(--color-successful)" radius={4} />
        </BarChart>
      </ChartContainer>
    </div>
  );
}
