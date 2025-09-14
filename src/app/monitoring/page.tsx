'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { ParametersTestedTable } from "@/components/dashboard/parameters-tested-table";
import { TotalSalesChart } from "@/components/dashboard/total-sales-chart";
import { RecentEventsTable } from "@/components/dashboard/recent-events-table";
import { InteractiveMap } from "@/components/monitoring/interactive-map";
import { motion } from 'framer-motion';

// Mock data generation
const generateMockEvents = (count: number) => {
    const statuses: ('Clear' | 'Warning' | 'Violation')[] = ['Clear', 'Warning', 'Violation'];
    const activities = ['Fishing', 'Transit', 'Anchored', 'Patrolling'];
    const species = ['Tuna', 'Mackerel', 'Sardine', 'Squid', null];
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
            speciesCaught: species[Math.floor(Math.random() * species.length)],
            catchWeightKg: Math.floor(Math.random() * 500),
            alertStatus: status,
            alertReason: status !== 'Clear' ? 'Proximity to MPA' : undefined,
        };
    });
};

export default function MonitoringPage() {
    const [events, setEvents] = useState(() => generateMockEvents(15));
    const [stats, setStats] = useState({ alerts: 5, vessels: 15, riskZones: 3 });

    useEffect(() => {
        const interval = setInterval(() => {
            // Update vessel positions and stats
            setEvents(prevEvents =>
                prevEvents.map(event => ({
                    ...event,
                    latitude: event.latitude + (Math.random() - 0.5) * 0.01,
                    longitude: event.longitude + (Math.random() - 0.5) * 0.01,
                    // Occasionally change activity or status
                    activity: Math.random() < 0.05 ? ['Fishing', 'Transit', 'Anchored'][Math.floor(Math.random() * 3)] : event.activity,
                }))
            );
            
            // Fluctuate main stats
            setStats(prevStats => ({
                alerts: Math.max(0, prevStats.alerts + (Math.random() > 0.5 ? 1 : -1)),
                vessels: 15,
                riskZones: Math.max(1, prevStats.riskZones + (Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0)),
            }));

        }, 2000); // Update every 2 seconds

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
                        <KpiCard title="Active Alerts" value={String(stats.alerts)} change="+2.1%" changeType="increase" />
                    </motion.div>
                    <motion.div custom={1} initial="hidden" animate="visible" variants={cardVariants}>
                        <KpiCard title="Vessels Tracked" value={String(stats.vessels)} change="-0.5%" changeType="decrease" />
                    </motion.div>
                    <motion.div custom={2} initial="hidden" animate="visible" variants={cardVariants}>
                        <KpiCard title="High-Risk Zones" value={String(stats.riskZones)} change="+5.0%" changeType="increase" />
                    </motion.div>
                     <motion.div custom={3} initial="hidden" animate="visible" variants={cardVariants}>
                        <Card>
                            <CardHeader><CardTitle>Parameters Tested</CardTitle></CardHeader>
                            <CardContent>
                                <ParametersTestedTable />
                            </CardContent>
                        </Card>
                     </motion.div>
                </div>

                {/* Center Column */}
                <div className="col-span-12 lg:col-span-6 flex flex-col space-y-6">
                    <motion.div custom={4} initial="hidden" animate="visible" variants={cardVariants} className="flex-grow min-h-[400px] lg:min-h-0">
                         <Card className="h-full">
                            <CardHeader>
                                <CardTitle>Live Vessel Monitoring</CardTitle>
                                <CardDescription>Real-time tracking of vessels in the Arabian Sea</CardDescription>
                            </CardHeader>
                            <CardContent className="h-[calc(100%-4rem)]">
                                <InteractiveMap events={events} />
                            </CardContent>
                        </Card>
                    </motion.div>
                    <motion.div custom={5} initial="hidden" animate="visible" variants={cardVariants}>
                        <Card>
                             <CardHeader><CardTitle>Recent Events</CardTitle></CardHeader>
                             <CardContent>
                                <RecentEventsTable events={events.slice(0, 5)} />
                             </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Right Column */}
                <div className="col-span-12 lg:col-span-3 space-y-6">
                    <motion.div custom={6} initial="hidden" animate="visible" variants={cardVariants}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Total Sales</CardTitle>
                                <CardDescription>Breakdown of sales by parameter</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <TotalSalesChart />
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
