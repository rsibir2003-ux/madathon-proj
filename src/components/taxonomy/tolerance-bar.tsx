
'use client';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

type ToleranceBarProps = {
    label: string;
    unit: string;
    range: [number, number];
    domain: [number, number];
    color: string;
};

export function ToleranceBar({ label, unit, range, domain, color }: ToleranceBarProps) {
    const [domainMin, domainMax] = domain;
    const [rangeMin, rangeMax] = range;
    
    const totalDomain = domainMax - domainMin;
    const leftOffset = ((rangeMin - domainMin) / totalDomain) * 100;
    const width = ((rangeMax - rangeMin) / totalDomain) * 100;
    
    const tooltipContent = `${label}: ${rangeMin} - ${rangeMax} ${unit}`;

    return (
        <TooltipProvider delayDuration={100}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className="space-y-1.5">
                        <div className="flex justify-between items-baseline">
                            <span className="text-sm font-medium text-muted-foreground">{label} ({unit})</span>
                            <span className="text-sm font-semibold">{rangeMin} - {rangeMax}</span>
                        </div>
                        <div className="w-full h-3 bg-secondary/30 rounded-full overflow-hidden relative">
                             <div 
                                className="absolute h-full rounded-full"
                                style={{
                                    left: `${leftOffset}%`,
                                    width: `${width}%`,
                                    background: `linear-gradient(to right, ${color}60, ${color}FF)`
                                }}
                            />
                        </div>
                    </div>
                </TooltipTrigger>
                <TooltipContent>
                    <p>{tooltipContent}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}

