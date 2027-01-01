"use client";

import { TrendingUp } from "lucide-react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export const description = "A multiple line chart";

const chartData = [
  { month: "იანვარი", desktop: 186, mobile: 80 },
  { month: "თებერვალი", desktop: 305, mobile: 200 },
  { month: "მარტი", desktop: 237, mobile: 120 },
  { month: "აპრილი", desktop: 73, mobile: 190 },
  { month: "მაისი", desktop: 209, mobile: 130 },
  { month: "ივნისი", desktop: 214, mobile: 140 },
];

const chartConfig = {
  desktop: {
    label: "კომპიუტერი",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "მობილური",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export function AppLineChart() {
  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>სტუმრები მოწყობილობების მიხედვით</CardTitle>
        <CardDescription>იანვარი - ივნისი 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Line
              dataKey="desktop"
              type="monotone"
              stroke="var(--color-desktop)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="mobile"
              type="monotone"
              stroke="var(--color-mobile)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 leading-none font-medium">
              ზრდა 5.2%-ით ამ თვეში <TrendingUp className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-2 leading-none text-muted-foreground">
              სტუმრების ჯამური რაოდენობა ბოლო 6 თვეში
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
