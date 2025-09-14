'use client';
import { useState, useEffect } from "react";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { initialMonitoringData, predatorList, preyList, invasiveList } from "@/lib/monitoring-data";
import { AlertCircle, Anchor, CheckCircle, Percent, Siren, Microscope, Fish, ShieldAlert, GitBranch } from 'lucide-react';
import { SpeciesListCard } from "@/components/monitoring/species-list-card";

type MonitoringData = typeof initialMonitoringData;

export default function MonitoringPage() {
    const [data, setData] = useState<MonitoringData>(initialMonitoringData);

    useEffect(() => {
        const interval = setInterval(() => {
            setData(prevData => {
                // Helper to create natural-looking fluctuations
                const fluctuate = (value: number, amount: number, min = 0, max = 100) => {
                    const newValue = value + (Math.random() - 0.5) * amount;
                    return Math.max(min, Math.min(max, newValue));
                };

                 // Helper to randomly add/remove from a list
                const updateSpeciesList = (currentList: string[], masterList: string[], probability: number) => {
                    let newList = [...currentList];
                    if (Math.random() < probability) { // Add a species
                        if (newList.length < masterList.length) {
                            const potentialAdditions = masterList.filter(s => !newList.includes(s));
                            if(potentialAdditions.length > 0) {
                                const speciesToAdd = potentialAdditions[Math.floor(Math.random() * potentialAdditions.length)];
                                newList.push(speciesToAdd);
                            }
                        }
                    } else if (Math.random() < probability && newList.length > 1) { // Remove a species
                         const speciesToRemoveIndex = Math.floor(Math.random() * newList.length);
                         newList.splice(speciesToRemoveIndex, 1);
                    }
                    return newList.slice(0, 5); // Keep list from getting too long
                };

                return {
                    ...prevData,
                    predator_species_present: updateSpeciesList(prevData.predator_species_present, predatorList, 0.1),
                    prey_species_detected: updateSpeciesList(prevData.prey_species_detected, preyList, 0.2),
                    invasive_species_present: updateSpeciesList(prevData.invasive_species_present, invasiveList, 0.05),
                    algal_bloom_presence: Math.random() < 0.02 ? !prevData.algal_bloom_presence : prevData.algal_bloom_presence,
                    coral_cover_percentage: fluctuate(prevData.coral_cover_percentage, 0.1),
                    seagrass_cover_percentage: fluctuate(prevData.seagrass_cover_percentage, 0.15),
                    fishing_pressure_index: fluctuate(prevData.fishing_pressure_index, 1.5),
                };
            });
        }, 1500); // Update every 1.5 seconds

        return () => clearInterval(interval);
    }, []);

    const getPressureVariant = (value: number) => {
        if (value > 75) return "destructive";
        if (value > 50) return "warning";
        return "success";
    };

    return (
        <DashboardShell>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Predator Species */}
                <SpeciesListCard 
                    title="Predator Species"
                    description="From eDNA & AI video feeds"
                    icon={<Fish className="text-red-400" />}
                    species={data.predator_species_present}
                    emptyMessage="No predators detected."
                />

                {/* Prey Species */}
                <SpeciesListCard 
                    title="Prey Species"
                    description="From acoustic & eDNA surveys"
                    icon={<Fish className="text-green-400" />}
                    species={data.prey_species_detected}
                    emptyMessage="No prey species detected."
                />

                {/* Invasive Species */}
                <SpeciesListCard 
                    title="Invasive Species"
                    description="Real-time eDNA alerts"
                    icon={<Siren className="text-orange-400" />}
                    species={data.invasive_species_present}
                    emptyMessage="No invasive species detected."
                />

                {/* Algal Bloom */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle>Algal Bloom</CardTitle>
                        <Microscope className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">
                            {data.algal_bloom_presence ? 'Detected' : 'Not Detected'}
                        </div>
                        <Badge variant={data.algal_bloom_presence ? 'destructive' : 'success'} className="mt-2">
                            {data.algal_bloom_presence ? <AlertCircle className="mr-2 h-4 w-4" /> : <CheckCircle className="mr-2 h-4 w-4" />}
                            {data.algal_bloom_presence ? 'High Alert' : 'Clear'}
                        </Badge>
                    </CardContent>
                </Card>

                {/* Habitat Cover */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle>Habitat Cover</CardTitle>
                        <GitBranch className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                       <div className="space-y-4 mt-2">
                           <div>
                               <div className="flex justify-between items-center mb-1">
                                   <span className="text-sm font-medium">Coral Cover</span>
                                   <span className="text-sm font-bold">{data.coral_cover_percentage.toFixed(1)}%</span>
                               </div>
                               <Progress value={data.coral_cover_percentage} />
                           </div>
                           <div>
                               <div className="flex justify-between items-center mb-1">
                                   <span className="text-sm font-medium">Seagrass Cover</span>
                                   <span className="text-sm font-bold">{data.seagrass_cover_percentage.toFixed(1)}%</span>
                               </div>
                               <Progress value={data.seagrass_cover_percentage} indicatorClassName="bg-green-500" />
                           </div>
                       </div>
                    </CardContent>
                </Card>

                {/* Fishing Pressure */}
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle>Fishing Pressure Index</CardTitle>
                        <Anchor className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">
                            {data.fishing_pressure_index.toFixed(1)}
                        </div>
                         <Badge variant={getPressureVariant(data.fishing_pressure_index)} className="mt-2">
                            {data.fishing_pressure_index > 75 && 'Extreme'}
                            {data.fishing_pressure_index > 50 && data.fishing_pressure_index <= 75 && 'High'}
                            {data.fishing_pressure_index <= 50 && 'Normal'}
                        </Badge>
                    </CardContent>
                </Card>
            </div>
        </DashboardShell>
    );
}
