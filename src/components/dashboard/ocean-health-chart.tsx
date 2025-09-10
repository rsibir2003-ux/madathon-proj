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
          dataKey="temperature_c"
          type="monotone"
          stroke="var(--color-temperature_c)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="salinity_psu"
          type="monotone"
          stroke="var(--color-salinity_psu)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="oxygen_mgL"
          type="monotone"
          stroke="var(--color-oxygen_mgL)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="chlorophyll_ugL"
          type="monotone"
          stroke="var(--color-chlorophyll_ugL)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="turbidity_NTU"
          type="monotone"
          stroke="var(--color-turbidity_NTU)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="nitrate_uM"
          type="monotone"
          stroke="var(--color-nitrate_uM)"
          strokeWidth={2}
          dot={false}
          strokeDasharray="3 3"
        />
        <Line
          dataKey="phosphate_uM"
          type="monotone"
          stroke="var(--color-phosphate_uM)"
          strokeWidth={2}
          dot={false}
          strokeDasharray="3 3"
        />
        <Line
          dataKey="silicate_uM"
          type="monotone"
          stroke="var(--color-silicate_uM)"
          strokeWidth={2}
          dot={false}
          strokeDasharray="3 3"
        />
      </LineChart>
    </ChartContainer>
  );
}
