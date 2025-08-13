"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartData = [
  { month: "January", views: 186, likes: 80 },
  { month: "February", views: 305, likes: 200 },
  { month: "March", views: 237, likes: 120 },
  { month: "April", views: 273, likes: 190 },
  { month: "May", views: 209, likes: 130 },
  { month: "June", views: 214, likes: 140 },
];

const chartConfig = {
  views: {
    label: "Views",
    color: "hsl(var(--primary))",
  },
  likes: {
    label: "Likes",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig;

export function AnalyticsChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="views" fill="var(--color-views)" radius={[4, 4, 0, 0]} />
        <Bar dataKey="likes" fill="var(--color-likes)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}
