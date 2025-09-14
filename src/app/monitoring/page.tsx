'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { InteractiveMap } from "@/components/monitoring/interactive-map";
import { motion } from 'framer-motion';
import { initialMonitoringData, predatorList, preyList, invasiveList } from '@/lib/monitoring-data';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { AlertCircle, CheckCircle, Fish, Siren, Waves, Zap } from 'lucide-react';
import { SpeciesListCard } from '@/components/monitoring/species-list-card';
import { Icons } from '@/components/icons';


const generateMockVessels = (count: number) => {
    const statuses: ('Clear' | 'Warning' | 'Violation')[] = ['Clear', 'Warning', 'Violation'];
    const activities = ['Fishing', 'Transit', 'Anchored', 'Patrolling'];
    const flags = ['IN', 'LK', 'MV', 'TH', 'ID'];

    return Array.from({ length: count }, (_, i) => {
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        return {
            vesselId: `VESSEL-${1000 + i}`,
            latitude: 9.5 + Math.random() * 2 - 1,
            longitude: 75.5 + Math.random() * 2 - 1,
            timestamp: new Date().toISOString(),
            vesselName: `Ocean Explorer ${i + 1}`,
            vesselFlag: flags[Math.floor(Math.random() * flags.length)],
            activity: activities[Math.floor(Math.random() * activities.length)],
            speciesCaught: null,
            catchWeightKg: 0,
            alertStatus: status,
            alertReason: status !== 'Clear' ? 'Proximity to MPA' : undefined,
        };
    });
};


export default function MonitoringPage() {
    const [vessels, setVessels] = useState(() => generateMockVessels(15));
    const [monitoringData, setMonitoringData] = useState(initialMonitoringData);

    useEffect(() => {
        const interval = setInterval(() => {
            // --- Vessel Data Simulation ---
            setVessels(prevVessels =>
                prevVessels.map(v => ({
                    ...v,
                    latitude: v.latitude + (Math.random() - 0.5) * 0.01,
                    longitude: v.longitude + (Math.random() - 0.5) * 0.01,
                }))
            );
            
            // --- Ecological Data Simulation ---
            setMonitoringData(prev => {
                const newPredators = new Set(prev.predator_species_present);
                if (Math.random() < 0.1) { // 10% chance to add/remove
                    const randomPredator = predatorList[Math.floor(Math.random() * predatorList.length)];
                    newPredators.has(randomPredator) ? newPredators.delete(randomPredator) : newPredators.add(randomPredator);
                }

                const newPrey = new Set(prev.prey_species_detected);
                 if (Math.random() < 0.2) { // 20% chance
                    const randomPrey = preyList[Math.floor(Math.random() * preyList.length)];
                    newPrey.has(randomPrey) ? newPrey.delete(randomPrey) : newPrey.add(randomPrey);
                }

                const newInvasive = new Set(prev.invasive_species_present);
                 if (Math.random() < 0.05) { // 5% chance
                    const randomInvasive = invasiveList[Math.floor(Math.random() * invasiveList.length)];
                    newInvasive.has(randomInvasive) ? newInvasive.delete(randomInvasive) : newInvasive.add(randomInvasive);
                }

                return {
                    ...prev,
                    predator_species_present: Array.from(newPredators),
                    prey_species_detected: Array.from(newPrey),
                    invasive_species_present: Array.from(newInvasive),
                    algal_bloom_presence: Math.random() < 0.02 ? !prev.algal_bloom_presence : prev.algal_bloom_presence,
                    coral_cover_percentage: Math.min(100, Math.max(0, prev.coral_cover_percentage + (Math.random() - 0.5) * 0.2)),
                    seagrass_cover_percentage: Math.min(100, Math.max(0, prev.seagrass_cover_percentage + (Math.random() - 0.5) * 0.3)),
                    fishing_pressure_index: Math.min(100, Math.max(0, prev.fishing_pressure_index + (Math.random() - 0.5) * 1.5)),
                }
            });

        }, 1500); // Update every 1.5 seconds

        return () => clearInterval(interval);
    }, []);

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
        <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8" style={{
            backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
        }}>
            <div className="grid grid-cols-12 gap-6 h-full">
                {/* Left Column */}
                <div className="col-span-12 lg:col-span-3 space-y-6">
                     <motion.div custom={0} initial="hidden" animate="visible" variants={cardVariants}>
                        <KpiCard title="Predators Detected" value={String(monitoringData.predator_species_present.length)} change="+2" changeType="increase" />
                    </motion.div>
                     <motion.div custom={1} initial="hidden" animate="visible" variants={cardVariants}>
                        <KpiCard title="Invasive Species" value={String(monitoringData.invasive_species_present.length)} change="+1" changeType="increase" />
                    </motion.div>
                     <motion.div custom={2} initial="hidden" animate="visible" variants={cardVariants}>
                        <KpiCard title="Fishing Pressure" value={monitoringData.fishing_pressure_index.toFixed(1)} change="-1.2" changeType="decrease" />
                    </motion.div>
                    <motion.div custom={3} initial="hidden" animate="visible" variants={cardVariants} className="h-[calc(100%-24rem)]">
                        <SpeciesListCard
                            title="Detected Prey Species"
                            description="Live feed from eDNA sensors"
                            icon={<Icons.prey className="w-8 h-8 text-blue-400" />}
                            species={monitoringData.prey_species_detected}
                            emptyMessage="No prey species detected."
                        />
                    </motion.div>
                </div>

                {/* Center Column */}
                <div className="col-span-12 lg:col-span-6 flex flex-col space-y-6">
                    <motion.div custom={4} initial="hidden" animate="visible" variants={cardVariants} className="flex-grow min-h-[400px] lg:min-h-0">
                         <Card className="h-full">
                            <CardHeader>
                                <CardTitle>Live Vessel Monitoring</CardTitle>
                                <CardDescription>Real-time ecosystem and vessel tracking in the Arabian Sea</CardDescription>
                            </CardHeader>
                            <CardContent className="h-[calc(100%-4rem)]">
                                <InteractiveMap events={vessels} />
                            </CardContent>
                        </Card>
                    </motion.div>
                    <motion.div custom={5} initial="hidden" animate="visible" variants={cardVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <SpeciesListCard
                            title="Detected Predators"
                            description="From eDNA & video feeds"
                            icon={<Icons.predator className="w-8 h-8 text-red-500" />}
                            species={monitoringData.predator_species_present}
                            emptyMessage="No predators detected."
                        />
                        <SpeciesListCard
                            title="Invasive Species Alert"
                            description="Urgent threats to ecosystem"
                            icon={<Siren className="w-8 h-8 text-yellow-400" />}
                            species={monitoringData.invasive_species_present}
                            emptyMessage="No invasive species detected."
                        />
                    </motion.div>
                </div>

                {/* Right Column */}
                <div className="col-span-12 lg:col-span-3 space-y-6">
                    <motion.div custom={6} initial="hidden" animate="visible" variants={cardVariants}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Habitat Health</CardTitle>
                                <CardDescription>Live data from remote sensing</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <div className="flex justify-between items-center mb-1 text-sm">
                                        <span className="font-medium text-muted-foreground">Coral Cover</span>
                                        <span className="font-semibold">{monitoringData.coral_cover_percentage.toFixed(1)}%</span>
                                    </div>
                                    <Progress value={monitoringData.coral_cover_percentage} indicatorClassName="bg-pink-500" />
                                </div>
                                 <div>
                                    <div className="flex justify-between items-center mb-1 text-sm">
                                        <span className="font-medium text-muted-foreground">Seagrass Cover</span>
                                        <span className="font-semibold">{monitoringData.seagrass_cover_percentage.toFixed(1)}%</span>
                                    </div>
                                    <Progress value={monitoringData.seagrass_cover_percentage} indicatorClassName="bg-green-500" />
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                     <motion.div custom={7} initial="hidden" animate="visible" variants={cardVariants}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Ecosystem Status</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                               <div className='flex items-center justify-between'>
                                   <div className='flex items-center gap-2'>
                                       <Waves className="w-5 h-5 text-cyan-400"/>
                                       <span className="font-medium">Algal Bloom</span>
                                   </div>
                                    {monitoringData.algal_bloom_presence ? (
                                        <Badge variant="destructive" className="flex items-center gap-1.5"><AlertCircle className="w-3.5 h-3.5" /> Detected</Badge>
                                    ) : (
                                        <Badge variant="success" className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5" /> Clear</Badge>
                                    )}
                               </div>
                               <div className='flex items-center justify-between'>
                                   <div className='flex items-center gap-2'>
                                       <Zap className="w-5 h-5 text-yellow-400"/>
                                       <span className="font-medium">Sensor Network</span>
                                   </div>
                                   <Badge variant="success">Operational</Badge>
                               </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
