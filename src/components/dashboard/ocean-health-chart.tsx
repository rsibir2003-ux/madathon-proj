'use client';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { oceanHealthConfig, oceanHealthData } from '@/lib/data';
import { Line, LineChart, CartesianGrid, XAxis, YAxis } from 'recharts';

export function OceanHealthChart() {
  return (
    <ChartContainer config={oceanHealthConfig} className="h-[300px] w-full">
      <LineChart data={oceanHealthData} margin={{ left: 12, right: 12 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <YAxis />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Line
          dataKey="temperature"
          type="monotone"
          stroke="var(--color-temperature)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="salinity"
          type="monotone"
          stroke="var(--color-salinity)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="oxygen"
          type="monotone"
          stroke="var(--color-oxygen)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="chlorophyll"
          type="monotone"
          stroke="var(--color-chlorophyll)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  );
}
