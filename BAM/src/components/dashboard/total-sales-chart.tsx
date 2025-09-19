'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Alkalinity', value: 300.78, color: 'hsl(var(--chart-1))' },
  { name: 'Arsenic', value: 834.35, color: 'hsl(var(--chart-2))' },
  { name: 'Boron', value: 507.38, color: 'hsl(var(--chart-5))' },
  { name: 'Cadmium', value: 250, color: 'hsl(var(--chart-3))'},
];

const renderLegend = (props: any) => {
    const { payload } = props;
    return (
      <ul className="flex flex-col space-y-1">
        {payload.map((entry: any, index: number) => (
          <li key={`item-${index}`} className="flex items-center">
            <div className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: entry.color }} />
            <span className="text-sm text-muted-foreground">{entry.value}</span>
            <span className="ml-auto text-sm text-muted-foreground">${data[index].value.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    );
};

export function TotalSalesChart() {
  return (
    <div className="w-full h-[350px] relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius="60%"
            outerRadius="80%"
            paddingAngle={5}
            dataKey="value"
            isAnimationActive={false}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} stroke={entry.color} />
            ))}
          </Pie>
          <Legend content={renderLegend} verticalAlign="bottom" align="center" />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
            <div className="text-2xl font-bold">$834.35</div>
            <div className="text-xs text-muted-foreground">Attribute</div>
        </div>
      </div>
    </div>
  );
}
