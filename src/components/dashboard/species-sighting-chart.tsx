'use client';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { speciesSightingsData } from '@/lib/data';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, LabelList } from 'recharts';

export function SpeciesSightingChart() {
  return (
    <ChartContainer config={{}} className="h-[300px] w-full">
      <BarChart
        data={speciesSightingsData}
        layout="vertical"
        margin={{ left: 10, right: 40 }}
      >
        <CartesianGrid horizontal={false} />
        <YAxis
          dataKey="name"
          type="category"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          width={60}
        />
        <XAxis dataKey="value" type="number" hide />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="line" />}
        />
        <Bar dataKey="value" radius={5}>
            <LabelList dataKey="value" position="right" offset={8} className="fill-foreground" fontSize={12} />
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}
