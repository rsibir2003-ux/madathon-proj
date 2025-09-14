'use client';

import { DashboardShell } from "@/components/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { RadialGaugeChart } from "@/components/monitoring/radial-gauge-chart";
import { SemiCircleGaugeChart } from "@/components/monitoring/semi-circle-gauge";
import { ThermometerGauge } from "@/components/monitoring/thermometer";

const kwhData = [
  { time: '01:00', kwh: 1.0 }, { time: '02:00', kwh: 0.8 }, { time: '03:00', kwh: 0.6 },
  { time: '04:00', kwh: 0.5 }, { time: '05:00', kwh: 0.55 }, { time: '06:00', kwh: 0.6 },
  { time: '07:00', kwh: 0.7 }, { time: '08:00', kwh: 0.8 }, { time: '09:00', kwh: 0.85 },
  { time: '10:00', kwh: 0.9 }, { time: '11:00', kwh: 1.0 }, { time: '12:00', kwh: 1.1 },
  { time: '13:00', kwh: 1.2 }, { time: '14:00', kwh: 1.15 }
];

export default function MonitoringPage() {
    return (
        <DashboardShell>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Weather Card */}
                <Card className="backdrop-blur-sm bg-card/60">
                    <CardHeader>
                        <CardTitle className="text-muted-foreground text-sm font-medium">Chennai</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold">85.91° F</div>
                        <div className="text-sm text-muted-foreground mt-2">
                            <p>Wind 9.22 MPH</p>
                            <p>Humidity 62 %</p>
                        </div>
                    </CardContent>
                </Card>

                {/* Monthly kWh Card */}
                <Card className="backdrop-blur-sm bg-card/60">
                    <CardHeader>
                        <CardTitle className="text-muted-foreground text-sm font-medium">Monthly kWh</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center">
                        <RadialGaugeChart value={54} maxValue={5000} unit="kWh" color="hsl(var(--chart-1))" />
                    </CardContent>
                </Card>

                {/* Cost and CO2 */}
                <Card className="backdrop-blur-sm bg-card/60">
                    <CardHeader>
                        <CardTitle className="text-muted-foreground text-sm font-medium">Cost this Month</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold text-[hsl(var(--chart-5))]">₹ 539.0</p>
                        <p className="text-xs text-green-500">↑ 3746.4</p>
                        <p className="text-muted-foreground text-sm font-medium mt-4">Co2 Emission</p>
                        <p className="text-2xl font-bold">1433.7 PPM</p>
                    </CardContent>
                </Card>
                
                {/* Current (A) Card */}
                <Card className="backdrop-blur-sm bg-card/60">
                    <CardHeader>
                        <CardTitle className="text-muted-foreground text-sm font-medium">Current (A)</CardTitle>
                    </CardHeader>
                     <CardContent className="flex items-center justify-center">
                        <RadialGaugeChart value={2.76} maxValue={10} unit="A" color="hsl(var(--chart-4))" />
                    </CardContent>
                </Card>

                {/* Time vs kWh */}
                <Card className="sm:col-span-2 lg:col-span-4 backdrop-blur-sm bg-card/60">
                    <CardHeader>
                        <CardTitle className="text-muted-foreground text-sm font-medium">Time vs kWh</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[250px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={kwhData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <defs>
                                    <linearGradient id="colorKwh" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.4}/>
                                        <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="time" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <Tooltip 
                                    contentStyle={{ 
                                        backgroundColor: 'hsl(var(--card))', 
                                        border: '1px solid hsl(var(--border))', 
                                        borderRadius: 'var(--radius)' 
                                    }}
                                />
                                <Area type="monotone" dataKey="kwh" stroke="hsl(var(--destructive))" strokeWidth={2} fillOpacity={1} fill="url(#colorKwh)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                
                {/* PowerFactor */}
                <Card className="backdrop-blur-sm bg-card/60">
                    <CardHeader><CardTitle className="text-muted-foreground text-sm font-medium">PowerFactor</CardTitle></CardHeader>
                    <CardContent className="flex items-center justify-center">
                        <SemiCircleGaugeChart value={1} maxValue={2} unit="PF" color="hsl(var(--chart-2))" />
                    </CardContent>
                </Card>

                {/* Usage Card */}
                <Card className="backdrop-blur-sm bg-card/60">
                     <CardHeader><CardTitle className="text-muted-foreground text-sm font-medium">Today's Usage</CardTitle></CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold text-blue-500">8.2 KWh</p>
                        <div className="mt-4">
                            <p className="text-muted-foreground text-sm font-medium">Monthly kWh</p>
                            <p className="text-xl font-bold text-blue-400">54.0 KWh</p>
                        </div>
                    </CardContent>
                </Card>

                {/* Total Watts */}
                <Card className="backdrop-blur-sm bg-card/60">
                    <CardHeader><CardTitle className="text-muted-foreground text-sm font-medium">Total Watts</CardTitle></CardHeader>
                    <CardContent className="flex items-center justify-center">
                         <RadialGaugeChart value={1737} maxValue={10000} unit="W" color="hsl(var(--chart-3))" />
                    </CardContent>
                </Card>

                {/* Temperature */}
                <Card className="backdrop-blur-sm bg-card/60">
                    <CardHeader><CardTitle className="text-muted-foreground text-sm font-medium">Temperature</CardTitle></CardHeader>
                    <CardContent className="flex items-center justify-center">
                        <ThermometerGauge value={20} />
                    </CardContent>
                </Card>

            </div>
        </DashboardShell>
    );
}
