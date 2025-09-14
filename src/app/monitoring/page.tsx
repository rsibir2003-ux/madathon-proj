'use client';
import { DashboardShell } from "@/components/dashboard-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { environmentData, vesselData, iotData, ecosystemSignals, Event } from "@/lib/monitoring-data";
import { Thermometer, Waves, Wind, Droplets, Gauge, Anchor, Fish, Tag, BarChart, Dna, Signal, Bot } from 'lucide-react';
import dynamic from 'next/dynamic';
import { Skeleton } from "@/components/ui/skeleton";

const InteractiveMap = dynamic(() => import('@/components/monitoring/interactive-map').then(mod => mod.InteractiveMap), { 
    ssr: false,
    loading: () => <Skeleton className="h-full w-full" />
});

export default function MonitoringPage() {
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
                            <span className="font-bold">{environmentData.waterTemp}°C</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-secondary/50">
                            <div className="flex items-center gap-3">
                                <Droplets className="h-5 w-5 text-cyan-400" />
                                <span className="font-medium">Salinity</span>
                            </div>
                            <span className="font-bold">{environmentData.salinity} PSU</span>
                        </div>
                         <div className="flex items-center justify-between p-2 rounded-lg bg-secondary/50">
                            <div className="flex items-center gap-3">
                                <Wind className="h-5 w-5 text-gray-400" />
                                <span className="font-medium">Wind</span>
                            </div>
                            <span className="font-bold">{environmentData.windSpeed} km/h</span>
                        </div>
                         <div className="flex items-center justify-between p-2 rounded-lg bg-secondary/50">
                            <div className="flex items-center gap-3">
                                <Waves className="h-5 w-5 text-blue-300" />
                                <span className="font-medium">Wave Height</span>
                            </div>
                            <span className="font-bold">{environmentData.waveHeight} m</span>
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
                          <InteractiveMap events={vesselData.events} />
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
                                {iotData.map(sensor => (
                                    <TableRow key={sensor.id}>
                                        <TableCell className="font-medium flex items-center gap-2"><Tag className="h-4 w-4 text-muted-foreground" /> {sensor.id}</TableCell>
                                        <TableCell>
                                            <Badge variant={sensor.status === 'Operational' ? 'success' : 'warning'}>{sensor.status}</Badge>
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
                                {ecosystemSignals.map(signal => (
                                    <TableRow key={signal.id}>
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
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

            </div>
        </DashboardShell>
    );
}
