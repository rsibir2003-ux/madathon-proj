


import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ArrowDown, ArrowUp, Minus } from 'lucide-react';

type KpiCardProps = {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease' | 'neutral';
};

export function KpiCard({ title, value, change, changeType }: KpiCardProps) {
  const showChange = change && changeType !== 'neutral';
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {showChange && <div className="flex items-center text-xs">
          {changeType === 'increase' && (
            <ArrowUp className="h-4 w-4 text-green-500" />
          )}
          {changeType === 'decrease' && (
             <ArrowDown className="h-4 w-4 text-red-500" />
          )}
         
          <span
            className={cn('ml-1', {
              'text-green-500': changeType === 'increase',
              'text-red-500': changeType === 'decrease',
            })}
          >
            {change}
          </span>
          <span className='text-muted-foreground ml-1'>in last hour</span>
        </div>}
      </CardContent>
    </Card>
  );
}

