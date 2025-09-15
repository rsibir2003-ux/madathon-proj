
'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { KpiCard } from "@/components/kpi-card";
import { InteractiveMap } from "@/components/monitoring/interactive-map";
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle, Fish, Siren, Waves, Zap, Loader2, Info } from 'lucide-react';
import { DashboardShell } from '@/components/dashboard-shell';
import { RecentEventsTable } from '@/components/dashboard/recent-events-table';

const getAISAlertStatus = (vessel: any) => {
    // Basic heuristics for alerts. This would be much more complex in a real system.
    if (vessel.sog > 15 && vessel.cog < 10) return { status: 'Warning', reason: 'High speed in potential fishing zone' };
    if (vessel.nav_status_code === 1) return { status: 'Warning', reason: 'Anchored in shipping lane' };
    return { status: 'Clear', reason: undefined };
}

const seaCoordinates = [
    [9.98, 76.05], [10.2, 75.9], [9.8, 76.1], [11.2, 75.5],
    [10.5, 75.8], [9.5, 76.2], [11.5, 75.3], [9.2, 76.3],
    [10.8, 75.7], [8.9, 76.5], [12.0, 75.1], [8.5, 76.8],
    [11.8, 75.2], [9.0, 76.4], [10.1, 76.0], [11.3, 75.4],
    [9.7, 76.15], [10.6, 75.75], [9.4, 76.25], [11.7, 75.25]
];

const generateSimulatedVesselData = (count = 20) => {
    const vessels = [];
    const activities = ['Under way using engine', 'Fishing', 'At anchor', 'Moored'];
    const vesselNames = ['Sagar Kanya', 'Matsya Drishti', 'Varuna', 'Sagar Sampada', 'Oceanic Explorer'];
    const flags = ['IN', 'MV', 'LK', 'AE', 'SG'];

    for(let i=0; i < count; i++) {
        const [baseLat, baseLon] = seaCoordinates[i % seaCoordinates.length];
        const lat = baseLat + (Math.random() - 0.5) * 0.1;
        const lon = baseLon + (Math.random() - 0.5) * 0.1;
        const status = Math.random() > 0.9 ? 'Warning' : 'Clear';
        vessels.push({
            vesselId: `SIM-${Math.floor(100000 + Math.random() * 900000)}`,
            latitude: lat,
            longitude: lon,
            timestamp: new Date().toISOString(),
            vesselName: vesselNames[i % vesselNames.length],
            vesselFlag: flags[i % flags.length],
            activity: activities[i % activities.length],
            speciesCaught: null,
            catchWeightKg: 0,
            alertStatus: status,
            alertReason: status === 'Warning' ? 'Simulated unusual activity' : undefined,
        });
    }
    return vessels;
};


export default function MonitoringPage() {
    const [vessels, setVessels] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string|null>(null);

    const loadFallbackData = () => {
        setVessels(generateSimulatedVesselData());
        setError("Live vessel feed unavailable. Displaying simulated data.");
    };

    useEffect(() => {
        const fetchVesselData = async () => {
            setLoading(true);
            setError(null);
            try {
                // This is a public API that provides AIS data. 
                // We're scoping it to an area in the Arabian Sea near Kochi.
                const response = await axios.get('https://api.vesselfinder.com/api/pub/pro.json?userkey=PROXY_8a2d7f8d6c7b94921b066023b6b1509a&bbox=8.9,74.5,10.9,77.5');
                
                if (response.data && response.data.AIS && Array.isArray(response.data.AIS) && response.data.AIS.length > 0) {
                    const formattedVessels = response.data.AIS.map((v: any) => {
                        const {status, reason} = getAISAlertStatus(v);
                        return {
                            vesselId: v.MMSI,
                            latitude: v.LAT,
                            longitude: v.LON,
                            timestamp: new Date(v.TIMESTAMP).toISOString(),
                            vesselName: v.NAME || 'N/A',
                            vesselFlag: v.FLAG,
                            activity: v.NAV_STATUS || 'Under way',
                            speciesCaught: null, // This would come from a different system
                            catchWeightKg: 0,    // This would come from a different system
                            alertStatus: status,
                            alertReason: reason,
                        };
                    });
                    setVessels(formattedVessels);
                } else {
                    throw new Error("No vessels found in the live feed.");
                }
            } catch (err) {
                console.error("Failed to fetch vessel data:", err);
                loadFallbackData();
            } finally {
                setLoading(false);
            }
        };

        fetchVesselData();
        const interval = setInterval(fetchVesselData, 120000); // Refresh every 2 minutes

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
    
    const violationCount = vessels.filter(v => v.alertStatus === 'Violation').length;
    const warningCount = vessels.filter(v => v.alertStatus === 'Warning').length;

    return (
        <DashboardShell>
            <div className="grid grid-cols-12 gap-6 h-full">
                {/* Center Column */}
                <div className="col-span-12 lg:col-span-8 flex flex-col space-y-6">
                    <motion.div custom={4} initial="hidden" animate="visible" variants={cardVariants} className="flex-grow min-h-[400px] lg:min-h-0">
                         <Card className="h-full">
                            <CardHeader>
                                <CardTitle>Live AIS Vessel Monitoring</CardTitle>
                                <CardDescription>
                                    Real-time vessel tracking in the Arabian Sea off the Kerala coast.
                                    {error && <span className="text-yellow-500 ml-2">({error})</span>}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="h-[calc(100%-4rem)]">
                                {loading && vessels.length === 0 && <div className="flex items-center justify-center h-full"><Loader2 className="h-8 w-8 animate-spin" /><span className="ml-2">Connecting to live feed...</span></div>}
                                {!loading && vessels.length === 0 && <div className="flex items-center justify-center h-full text-destructive"><Info className="h-6 w-6 mr-2" />No vessels detected.</div>}
                                {vessels.length > 0 && <InteractiveMap events={vessels} />}
                            </CardContent>
                        </Card>
                    </motion.div>
                    <motion.div custom={5} initial="hidden" animate="visible" variants={cardVariants}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Recent Vessel Activity</CardTitle>
                                <CardDescription>Summary of the most recently updated vessel positions.</CardDescription>
                            </CardHeader>
                            <CardContent>
                               <RecentEventsTable events={vessels.slice(0, 5)} />
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Right Column */}
                <div className="col-span-12 lg:col-span-4 space-y-6">
                     <motion.div custom={0} initial="hidden" animate="visible" variants={cardVariants}>
                        <KpiCard title="Vessels Tracked" value={String(vessels.length)} change="" changeType="neutral" />
                    </motion.div>
                     <motion.div custom={1} initial="hidden" animate="visible" variants={cardVariants}>
                        <KpiCard title="Active Warnings" value={String(warningCount)} change="" changeType="neutral" />
                    </motion.div>
                     <motion.div custom={2} initial="hidden" animate="visible" variants={cardVariants}>
                        <KpiCard title="Potential Violations" value={String(violationCount)} change="" changeType="neutral" />
                    </motion.div>
                     <motion.div custom={7} initial="hidden" animate="visible" variants={cardVariants}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Ecosystem Status</CardTitle>
                                <CardDescription>Note: This is simulated data.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                               <div className='flex items-center justify-between'>
                                   <div className='flex items-center gap-2'>
                                       <Waves className="w-5 h-5 text-cyan-400"/>
                                       <span className="font-medium">Algal Bloom</span>
                                   </div>
                                    <Badge variant="success" className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5" /> Clear</Badge>
                               </div>
                               <div className='flex items-center justify-between'>
                                   <div className='flex items-center gap-2'>
                                       <Siren className="w-5 h-5 text-yellow-400"/>
                                       <span className="font-medium">Invasive Species</span>
                                   </div>
                                    <Badge variant="destructive">Detected</Badge>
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
        </DashboardShell>
    );
}
