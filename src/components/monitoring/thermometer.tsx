'use client';
import { motion } from 'framer-motion';

interface ThermometerGaugeProps {
  value: number;
}

export function ThermometerGauge({ value }: ThermometerGaugeProps) {
  const percentage = Math.max(0, Math.min(100, (value / 50) * 100)); // Assuming max temp is 50 for scaling

  return (
    <div className="flex items-end justify-center h-48 w-24">
      <div className="relative w-8 h-40 bg-muted rounded-full">
        <motion.div
          className="absolute bottom-0 w-full bg-[hsl(var(--chart-3))] rounded-full"
          initial={{ height: 0 }}
          animate={{ height: `${percentage}%` }}
          transition={{ duration: 1 }}
        />
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[hsl(var(--chart-3))] border-4 border-muted" />
      </div>
      <div className="ml-4 text-3xl font-bold flex items-baseline">
        {value}<span className="text-xl">°C</span>
      </div>
    </div>
  );
}
