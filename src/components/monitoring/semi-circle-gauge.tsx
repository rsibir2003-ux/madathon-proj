'use client';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface SemiCircleGaugeChartProps {
    value: number;
    maxValue: number;
    unit: string;
    color: string;
}

export function SemiCircleGaugeChart({ value, maxValue, unit, color }: SemiCircleGaugeChartProps) {
    const percentage = (value / maxValue) * 100;
    const data = [
        { name: 'value', value: percentage, color: color },
        { name: 'background', value: 100 - percentage, color: 'hsl(var(--muted))' },
    ];

    return (
        <div className="w-48 h-24 relative">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="100%"
                        innerRadius="70%"
                        outerRadius="100%"
                        startAngle={180}
                        endAngle={0}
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
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
                <span className="text-3xl font-bold" style={{color: color}}>{value}</span>
                <span className="text-sm text-muted-foreground">{unit}</span>
            </div>
        </div>
    );
}
