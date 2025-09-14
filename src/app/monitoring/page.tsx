'use client';

import { useState, useEffect } from 'react';
import { DashboardShell } from "@/components/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { RadialGaugeChart } from "@/components/monitoring/radial-gauge-chart";
import { SemiCircleGaugeChart } from "@/components/monitoring/semi-circle-gauge";
import { ThermometerGauge } from "@/components/monitoring/thermometer";

const initialKwhData = [
  { time: '01:00', kwh: 1.0 }, { time: '02:00', kwh: 0.8 }, { time: '03:00', kwh: 0.6 },
  { time: '04:00', kwh: 0.5 }, { time: '05:00', kwh: 0.55 }, { time: '06:00', kwh: 0.6 },
  { time: '07:00', kwh: 0.7 }, { time: '08:00', kwh: 0.8 }, { time: '09:00', kwh: 0.85 },
  { time: '10:00', kwh: 0.9 }, { time: '11:00', kwh: 1.0 }, { time: '12:00', kwh: 1.1 },
  { time: '13:00', kwh: 1.2 }, { time: '14:00', kwh: 1.15 }
];

const fluctuate = (value: number, factor: number) => {
    return value + (Math.random() - 0.5) * factor;
};

export default function MonitoringPage() {
    const [weather, setWeather] = useState({ tempF: 85.91, wind: 9.22, humidity: 62 });
    const [monthlyKwh, setMonthlyKwh] = useState(54);
    const [cost, setCost] = useState(539.0);
    const [co2, setCo2] = useState(1433.7);
    const [currentA, setCurrentA] = useState(2.76);
    const [powerFactor, setPowerFactor] = useState(1);
    const [todaysUsage, setTodaysUsage] = useState(8.2);
    const [totalWatts, setTotalWatts] = useState(1737);
    const [thermometerTemp, setThermometerTemp] = useState(20);
    const [kwhData, setKwhData] = useState(initialKwhData);

    useEffect(() => {
        const interval = setInterval(() => {
            setWeather({
                tempF: fluctuate(85.91, 1),
                wind: fluctuate(9.22, 2),
                humidity: fluctuate(62, 5),
            });
            setMonthlyKwh(prev => fluctuate(prev, 0.5));
            setCost(prev => fluctuate(prev, 10));
            setCo2(prev => fluctuate(prev, 20));
            setCurrentA(fluctuate(2.76, 0.5));
            setPowerFactor(fluctuate(1, 0.1));
            setTodaysUsage(prev => fluctuate(prev, 0.1));
            setTotalWatts(fluctuate(1737, 50));
            setThermometerTemp(fluctuate(20, 2));
            setKwhData(prevData =>
                prevData.map(d => ({ ...d, kwh: fluctuate(d.kwh, 0.05) }))
            );
        }, 2000); // Update every 2 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <DashboardShell>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Weather Card */}
                <Card className="backdrop-blur-sm bg-card/60">
                    <CardHeader>
                        <CardTitle className="text-muted-foreground text-sm font-medium">Chennai</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold">{weather.tempF.toFixed(2)}° F</div>
                        <div className="text-sm text-muted-foreground mt-2">
                            <p>Wind {weather.wind.toFixed(2)} MPH</p>
                            <p>Humidity {Math.round(weather.humidity)} %</p>
                        </div>
                    </CardContent>
                </Card>

                {/* Monthly kWh Card */}
                <Card className="backdrop-blur-sm bg-card/60">
                    <CardHeader>
                        <CardTitle className="text-muted-foreground text-sm font-medium">Monthly kWh</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center">
                        <RadialGaugeChart value={parseFloat(monthlyKwh.toFixed(1))} maxValue={5000} unit="kWh" color="hsl(var(--chart-1))" />
                    </CardContent>
                </Card>

                {/* Cost and CO2 */}
                <Card className="backdrop-blur-sm bg-card/60">
                    <CardHeader>
                        <CardTitle className="text-muted-foreground text-sm font-medium">Cost this Month</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold text-[hsl(var(--chart-5))]">₹ {cost.toFixed(1)}</p>
                        <p className="text-xs text-green-500">↑ 3746.4</p>
                        <p className="text-muted-foreground text-sm font-medium mt-4">Co2 Emission</p>
                        <p className="text-2xl font-bold">{co2.toFixed(1)} PPM</p>
                    </CardContent>
                </Card>
                
                {/* Current (A) Card */}
                <Card className="backdrop-blur-sm bg-card/60">
                    <CardHeader>
                        <CardTitle className="text-muted-foreground text-sm font-medium">Current (A)</CardTitle>
                    </CardHeader>
                     <CardContent className="flex items-center justify-center">
                        <RadialGaugeChart value={parseFloat(currentA.toFixed(2))} maxValue={10} unit="A" color="hsl(var(--chart-4))" />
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
                        <SemiCircleGaugeChart value={parseFloat(powerFactor.toFixed(2))} maxValue={2} unit="PF" color="hsl(var(--chart-2))" />
                    </CardContent>
                </Card>

                {/* Usage Card */}
                <Card className="backdrop-blur-sm bg-card/60">
                     <CardHeader><CardTitle className="text-muted-foreground text-sm font-medium">Today's Usage</CardTitle></CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold text-blue-500">{todaysUsage.toFixed(1)} KWh</p>
                        <div className="mt-4">
                            <p className="text-muted-foreground text-sm font-medium">Monthly kWh</p>
                            <p className="text-xl font-bold text-blue-400">{monthlyKwh.toFixed(1)} KWh</p>
                        </div>
                    </CardContent>
                </Card>

                {/* Total Watts */}
                <Card className="backdrop-blur-sm bg-card/60">
                    <CardHeader><CardTitle className="text-muted-foreground text-sm font-medium">Total Watts</CardTitle></CardHeader>
                    <CardContent className="flex items-center justify-center">
                         <RadialGaugeChart value={Math.round(totalWatts)} maxValue={10000} unit="W" color="hsl(var(--chart-3))" />
                    </CardContent>
                </Card>

                {/* Temperature */}
                <Card className="backdrop-blur-sm bg-card/60">
                    <CardHeader><CardTitle className="text-muted-foreground text-sm font-medium">Temperature</CardTitle></CardHeader>
                    <CardContent className="flex items-center justify-center">
                        <ThermometerGauge value={parseFloat(thermometerTemp.toFixed(1))} />
                    </CardContent>
                </Card>

            </div>
        </DashboardShell>
    );
}
