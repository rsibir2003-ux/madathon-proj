'use client';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface RadialGaugeChartProps {
    value: number;
    maxValue: number;
    unit: string;
    color: string;
}

export function RadialGaugeChart({ value, maxValue, unit, color }: RadialGaugeChartProps) {
    const percentage = (value / maxValue) * 100;
    const data = [
        { name: 'value', value: percentage, color: color },
        { name: 'background', value: 100 - percentage, color: 'hsl(var(--muted))' },
    ];

    return (
        <div className="w-40 h-40 relative">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius="70%"
                        outerRadius="90%"
                        startAngle={90}
                        endAngle={-270}
                        paddingAngle={0}
                        dataKey="value"
                        isAnimationActive={false}
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} stroke={entry.color} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-bold" style={{color: color}}>{value}</span>
                <span className="text-sm text-muted-foreground">{unit}</span>
            </div>
        </div>
    );
}
