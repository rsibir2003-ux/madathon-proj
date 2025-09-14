'use client';
import { DashboardShell } from "@/components/dashboard-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { environmentData as initialEnvData, vesselData as initialVesselData, iotData as initialIotData, ecosystemSignals as initialSignals, Event } from "@/lib/monitoring-data";
import { Thermometer, Waves, Wind, Droplets, Anchor, Dna, Signal, Bot, BarChart } from 'lucide-react';
import dynamic from 'next/dynamic';
import { Skeleton } from "@/components/ui/skeleton";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const InteractiveMap = dynamic(() => import('@/components/monitoring/interactive-map').then(mod => mod.InteractiveMap), { 
    ssr: false,
    loading: () => <Skeleton className="h-full w-full" />
});

type EnvironmentData = typeof initialEnvData;
type IotData = typeof initialIotData;
type EcosystemSignal = typeof initialSignals[0];

export default function MonitoringPage() {
    const [env, setEnv] = useState<EnvironmentData>(initialEnvData);
    const [vessels, setVessels] = useState<Event[]>(initialVesselData.events);
    const [iot, setIot] = useState<IotData>(initialIotData);
    const [signals, setSignals] = useState<EcosystemSignal[]>(initialSignals);

    useEffect(() => {
        const interval = setInterval(() => {
            const time = Date.now() / 10000; // time in 10s of seconds for slower sine wave

            // Fluctuate environment data smoothly
            setEnv(prevEnv => ({
                ...prevEnv,
                waterTemp: parseFloat((initialEnvData.waterTemp + Math.sin(time) * 0.5).toFixed(1)),
                salinity: parseFloat((initialEnvData.salinity + Math.cos(time) * 0.2).toFixed(1)),
                windSpeed: Math.max(0, initialEnvData.windSpeed + Math.sin(time * 1.5) * 5),
                waveHeight: Math.max(0.1, parseFloat((initialEnvData.waveHeight + (Math.cos(time * 2) * 0.3)).toFixed(1)))
            }));

            // Fluctuate vessel positions
            setVessels(prevVessels => prevVessels.map(v => ({
                ...v,
                latitude: v.latitude + (Math.random() - 0.5) * 0.0005,
                longitude: v.longitude + (Math.random() - 0.5) * 0.0005,
            })));

            // Fluctuate IoT sensor status
            setIot(prevIot => {
                const newIot = [...prevIot];
                if (Math.random() > 0.95) { // Lower probability to feel less chaotic
                    const randomIndex = Math.floor(Math.random() * newIot.length);
                    const statuses: typeof initialIotData[0]['status'][] = ["Operational", "Battery Low", "Signal Lost", "Maintenance"];
                    newIot[randomIndex].status = statuses[Math.floor(Math.random() * statuses.length)];
                }
                return newIot;
            });
            
            // Fluctuate ecosystem signals
            setSignals(prevSignals => {
                 const newSignals = prevSignals.map(s => ({
                    ...s,
                    confidence: Math.min(100, Math.max(70, s.confidence + Math.floor((Math.random() - 0.45) * 4)))
                }));
                // Occasionally add a new signal
                if (Math.random() > 0.98) {
                    const newId = `SIG${Math.floor(Math.random() * 900) + 100}`;
                    if (!newSignals.some(s => s.id === newId)) {
                        newSignals.unshift({
                             id: newId,
                             source: ['Acoustic', 'eDNA', 'Video'][Math.floor(Math.random()*3)] as any,
                             signal: 'New anomalous pattern detected',
                             confidence: Math.floor(Math.random() * 30) + 70,
                             timestamp: new Date().toISOString()
                        });
                    }
                }
                return newSignals.slice(0, 5); // Keep list from growing too long
            });


        }, 1000); // Update every second

        return () => clearInterval(interval);
    }, []);

    return (
        <DashboardShell>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
                
                {/* Environment Card */}
                <Card className="xl:col-span-1">
                    <CardHeader className="flex flex-row items-center gap-2">
                        <Waves className="h-6 w-6 text-blue-400" />
                        <div>
                            <CardTitle>Environment</CardTitle>
                            <CardDescription>Water, weather & ocean</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-2 rounded-lg bg-secondary/50">
                            <div className="flex items-center gap-3">
                                <Thermometer className="h-5 w-5 text-red-400" />
                                <span className="font-medium">Water Temp</span>
                            </div>
                            <span className="font-bold">{env.waterTemp.toFixed(1)}°C</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-secondary/50">
                            <div className="flex items-center gap-3">
                                <Droplets className="h-5 w-5 text-cyan-400" />
                                <span className="font-medium">Salinity</span>
                            </div>
                            <span className="font-bold">{env.salinity.toFixed(1)} PSU</span>
                        </div>
                         <div className="flex items-center justify-between p-2 rounded-lg bg-secondary/50">
                            <div className="flex items-center gap-3">
                                <Wind className="h-5 w-5 text-gray-400" />
                                <span className="font-medium">Wind</span>
                            </div>
                            <span className="font-bold">{env.windSpeed.toFixed(0)} km/h</span>
                        </div>
                         <div className="flex items-center justify-between p-2 rounded-lg bg-secondary/50">
                            <div className="flex items-center gap-3">
                                <Waves className="h-5 w-5 text-blue-300" />
                                <span className="font-medium">Wave Height</span>
                            </div>
                            <span className="font-bold">{env.waveHeight.toFixed(1)} m</span>
                        </div>
                    </CardContent>
                </Card>

                {/* Vessel & Gear Card */}
                <Card className="xl:col-span-2">
                    <CardHeader className="flex flex-row items-center gap-2">
                        <Anchor className="h-6 w-6 text-gray-500" />
                        <div>
                           <CardTitle>Vessel & Gear</CardTitle>
                           <CardDescription>AIS, GPS, fuel & catch data</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                       <div className="h-64 w-full rounded-md overflow-hidden border">
                          <InteractiveMap events={vessels} />
                       </div>
                    </CardContent>
                </Card>

                {/* IoT Sensors Card */}
                 <Card className="xl:col-span-1">
                    <CardHeader className="flex flex-row items-center gap-2">
                        <Signal className="h-6 w-6 text-green-400" />
                        <div>
                            <CardTitle>IoT Sensors</CardTitle>
                            <CardDescription>Tags, bio-loggers, diagnostics</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Sensor</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {iot.map(sensor => (
                                    <TableRow key={sensor.id}>
                                        <TableCell className="font-medium flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                                            {sensor.id}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={sensor.status === 'Operational' ? 'success' : (sensor.status === 'Battery Low' ? 'warning' : 'destructive')}>{sensor.status}</Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                {/* Ecosystem Signals Card */}
                <Card className="xl:col-span-4">
                     <CardHeader className="flex flex-row items-center gap-2">
                        <Bot className="h-6 w-6 text-purple-400" />
                        <div>
                            <CardTitle>Ecosystem Signals</CardTitle>
                            <CardDescription>AI-driven alerts from video, eDNA & remote sensing</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Source</TableHead>
                                    <TableHead>Signal</TableHead>
                                    <TableHead>Confidence</TableHead>
                                    <TableHead>Timestamp</TableHead>
                                </TableRow>
                            </TableHeader>
                             <TableBody>
                                <AnimatePresence initial={false}>
                                {signals.map(signal => (
                                    <motion.tr
                                        key={signal.id}
                                        layout
                                        initial={{ opacity: 0, y: -20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.3 }}
                                        className="border-b"
                                    >
                                        <TableCell className="font-medium flex items-center gap-2">
                                            {signal.source === 'eDNA' && <Dna className="h-4 w-4 text-pink-400" />}
                                            {signal.source === 'Acoustic' && <Signal className="h-4 w-4 text-yellow-400" />}
                                            {signal.source === 'Video' && <BarChart className="h-4 w-4 text-cyan-400" />}
                                            {signal.source}
                                        </TableCell>
                                        <TableCell>{signal.signal}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Progress value={signal.confidence} className="w-24 h-2" />
                                                <span>{signal.confidence}%</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">{new Date(signal.timestamp).toLocaleTimeString()}</TableCell>
                                    </motion.tr>
                                ))}
                                </AnimatePresence>
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

            </div>
        </DashboardShell>
    );
}
