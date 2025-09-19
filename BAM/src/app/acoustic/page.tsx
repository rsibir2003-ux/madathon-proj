
'use client';
import { useState, useEffect, useMemo } from 'react';
import { DashboardShell } from '@/components/dashboard-shell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { acousticData as initialAcousticData } from '@/lib/data';
import { KpiCard } from '@/components/kpi-card';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { ChartTooltipContent, ChartContainer } from '@/components/ui/chart';
import { motion } from 'framer-motion';

export default function AcousticPage() {
    const [acousticData, setAcousticData] = useState(initialAcousticData);

    // This data is simulated.
    useEffect(() => {
        const interval = setInterval(() => {
            setAcousticData(prevData =>
                prevData.map(item => ({
                    ...item,
                    biomassEst: Math.max(100, item.biomassEst + (Math.random() - 0.5) * 50),
                    svMean: item.svMean + (Math.random() - 0.5) * 0.5,
                    nasc: Math.max(100, item.nasc + (Math.random() - 0.5) * 200),
                }))
            );
        }, 2500); // Update every 2.5 seconds

        return () => clearInterval(interval);
    }, []);

    const { totalBiomass, schoolCount, dominantFrequency } = useMemo(() => {
        const total = acousticData.reduce((sum, item) => sum + item.biomassEst, 0);
        const freqCounts = acousticData.reduce((acc, item) => {
            acc[item.frequency] = (acc[item.frequency] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        
        const dominant = Object.keys(freqCounts).reduce((a, b) => freqCounts[a] > freqCounts[b] ? a : b, '');

        return {
            totalBiomass: total,
            schoolCount: acousticData.length,
            dominantFrequency: dominant,
        };
    }, [acousticData]);

    const chartData = useMemo(() => {
        return acousticData.map(d => ({
            x: new Date(d.date).getTime(),
            y: d.depth,
            z: d.nasc, // Nautical Area Scattering Coefficient
            ...d
        }));
    }, [acousticData]);

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.1,
                duration: 0.5,
                ease: "easeOut"
            }
        })
    };

  return (
    <DashboardShell>
      <div className="grid gap-6">
        <div className="grid md:grid-cols-3 gap-6">
             <motion.div custom={0} initial="hidden" animate="visible" variants={cardVariants}>
                <KpiCard title="Total Biomass Estimate (Simulated)" value={`${(totalBiomass / 1000).toFixed(2)} kT`} change="+3.4%" changeType="increase"/>
            </motion.div>
            <motion.div custom={1} initial="hidden" animate="visible" variants={cardVariants}>
                <KpiCard title="Detected Fish Schools (Simulated)" value={String(schoolCount)} change="-5" changeType="decrease"/>
            </motion.div>
             <motion.div custom={2} initial="hidden" animate="visible" variants={cardVariants}>
                <KpiCard title="Dominant Frequency" value={dominantFrequency} change="" changeType="neutral"/>
            </motion.div>
        </div>
        <motion.div custom={3} initial="hidden" animate="visible" variants={cardVariants}>
            <Card>
            <CardHeader>
                <CardTitle>Simulated Sonar Echogram</CardTitle>
                <CardDescription>
                Acoustic backscatter visualization. Bubble size corresponds to school density (NASC). Note: This is simulated data for demonstration.
                </CardDescription>
            </CardHeader>
            <CardContent>
                 <ChartContainer config={{}} className="h-[400px] w-full">
                    <ResponsiveContainer>
                        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                            <CartesianGrid stroke="hsl(var(--border) / 0.2)" />
                            <XAxis 
                                type="number" 
                                dataKey="x" 
                                domain={['dataMin', 'dataMax']}
                                tickFormatter={(time) => new Date(time).toLocaleTimeString()}
                                name="Time"
                                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                            />
                            <YAxis 
                                type="number" 
                                dataKey="y" 
                                name="Depth" 
                                unit="m"
                                reversed={true}
                                domain={[0, 'dataMax + 50']}
                                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                            />
                            <ZAxis type="number" dataKey="z" range={[100, 2000]} name="NASC" unit="m²/nmi²"/>
                            <Tooltip 
                                cursor={{ strokeDasharray: '3 3' }} 
                                content={<ChartTooltipContent 
                                    labelFormatter={(value) => new Date(value as number).toLocaleString()} 
                                    formatter={(value, name) => `${(value as number).toFixed(2)}` }
                                />} 
                            />
                            <Scatter name="Fish Schools" data={chartData} fill="hsl(var(--primary))" opacity={0.6} />
                        </ScatterChart>
                    </ResponsiveContainer>
                 </ChartContainer>
            </CardContent>
            </Card>
        </motion.div>
        <motion.div custom={4} initial="hidden" animate="visible" variants={cardVariants}>
            <Card>
                <CardHeader>
                    <CardTitle>Acoustic Transect Log</CardTitle>
                    <CardDescription>Records from past acoustic surveys (Simulated Data).</CardDescription>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Transect ID</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Target School</TableHead>
                        <TableHead>Depth (m)</TableHead>
                        <TableHead>Frequency</TableHead>
                        <TableHead>Mean SV (dB)</TableHead>
                        <TableHead>NASC (m²/nmi²)</TableHead>
                        <TableHead className="text-right">Biomass Est. (kg)</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {acousticData.map((item) => (
                        <TableRow key={item.transectId}>
                            <TableCell className="font-medium">{item.transectId}</TableCell>
                            <TableCell>{new Date(item.date).toLocaleString()}</TableCell>
                            <TableCell>{item.targetSpecies}</TableCell>
                            <TableCell>{item.depth}m</TableCell>
                            <TableCell>{item.frequency}</TableCell>
                            <TableCell>{item.svMean.toFixed(2)}</TableCell>
                            <TableCell>{item.nasc.toFixed(0)}</TableCell>
                            <TableCell className="font-semibold text-right">{item.biomassEst.toFixed(1)}</TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
        </motion.div>
      </div>
    </DashboardShell>
  );
}
