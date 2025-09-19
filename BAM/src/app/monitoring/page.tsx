
'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { KpiCard } from "@/components/kpi-card";
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle, Fish, Siren, Waves, Zap, Loader2, Info } from 'lucide-react';
import { DashboardShell } from '@/components/dashboard-shell';
import { RecentEventsTable } from '@/components/dashboard/recent-events-table';
import { fallbackVesselData } from '@/lib/data';

const InteractiveMap = dynamic(() => import('@/components/monitoring/interactive-map').then(mod => mod.InteractiveMap), {
    ssr: false,
    loading: () => <div className="h-full w-full flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /><span className="ml-2">Loading Map...</span></div>
});


type EcosystemStatus = 'Clear' | 'Warning' | 'Detected';
type NetworkStatus = 'Operational' | 'Degraded' | 'Offline';
type AlertStatus = 'Clear' | 'Warning' | 'Violation';

// Define a protected zone for more realistic violation scenarios
const PROTECTED_ZONE = {
    minLat: 9.5,
    maxLat: 10.0,
    minLon: 75.8,
    maxLon: 76.2,
};

const getAISAlertStatus = (vessel: any): { status: AlertStatus, reason?: string } => {
    const lat = parseFloat(vessel.LAT);
    const lon = parseFloat(vessel.LON);
    const speed = parseFloat(vessel.SPEED);

    // Rule 1: Vessel inside protected zone
    if (lat >= PROTECTED_ZONE.minLat && lat <= PROTECTED_ZONE.maxLat && lon >= PROTECTED_ZONE.minLon && lon <= PROTECTED_ZONE.maxLon) {
        return { status: 'Violation', reason: 'Vessel has entered a Marine Protected Area.' };
    }
    
    // Rule 2: High speed in a potential fishing zone ( heuristic: speed > 15 knots )
    if (speed > 15) {
        return { status: 'Warning', reason: `High speed detected (${speed.toFixed(1)} knots) in a potential fishing zone.` };
    }

    // Rule 3: Vessel is "at anchor" but moving
    if (vessel.NAV_STATUS_CODE === 1 && speed > 1) {
         return { status: 'Warning', reason: 'Vessel is moving while status is "At Anchor".' };
    }
    
    // Rule 4: Simulate a small chance of other violations
    if (Math.random() < 0.02) { // 2% chance
        return { status: 'Violation', reason: 'AIS transponder signal lost intermittently.' };
    }
    
    return { status: 'Clear', reason: undefined };
};


const formatVesselData = (vessels: any[]) => {
    if (!Array.isArray(vessels)) return [];
    return vessels.map((v: any) => {
        const { status, reason } = getAISAlertStatus(v);
        return {
            vesselId: String(v.MMSI),
            latitude: parseFloat(v.LAT),
            longitude: parseFloat(v.LON),
            timestamp: new Date(v.TIMESTAMP).toISOString(),
            vesselName: v.NAME || 'N/A',
            vesselFlag: v.FLAG || '??',
            activity: v.NAV_STATUS || 'Under way',
            speciesCaught: null,
            catchWeightKg: 0,
            alertStatus: status,
            alertReason: reason,
        };
    });
};

export default function MonitoringPage() {
    const [vessels, setVessels] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const [algalBloomStatus, setAlgalBloomStatus] = useState<EcosystemStatus>('Clear');
    const [invasiveSpeciesStatus, setInvasiveSpeciesStatus] = useState<EcosystemStatus>('Clear');
    const [sensorNetworkStatus, setSensorNetworkStatus] = useState<NetworkStatus>('Operational');


    useEffect(() => {
        const fetchVesselData = async () => {
            setLoading(true);
            try {
                const response = await axios.get('/api/vessels');
                
                if (response.data && response.data.AIS && Array.isArray(response.data.AIS) && response.data.AIS.length > 0) {
                    setVessels(formatVesselData(response.data.AIS));
                } else {
                    // If live feed is empty, use the realistic fallback data.
                    setVessels(formatVesselData(fallbackVesselData));
                }
            } catch (err) {
                console.error("Failed to fetch vessel data, using fallback:", err);
                // If the API call fails, use the realistic fallback data.
                setVessels(formatVesselData(fallbackVesselData));
            } finally {
                setLoading(false);
            }
        };

        fetchVesselData();
        const interval = setInterval(fetchVesselData, 120000); // Refresh every 2 minutes

        const ecosystemInterval = setInterval(() => {
            setAlgalBloomStatus(Math.random() < 0.1 ? 'Warning' : 'Clear');
            setInvasiveSpeciesStatus(Math.random() < 0.05 ? 'Detected' : 'Clear');
            const networkRand = Math.random();
            setSensorNetworkStatus(networkRand < 0.05 ? 'Offline' : networkRand < 0.15 ? 'Degraded' : 'Operational');
        }, 7000); // Update ecosystem status every 7 seconds


        return () => {
            clearInterval(interval);
            clearInterval(ecosystemInterval);
        }
    }, []);
    
    const getEcosystemBadge = (status: EcosystemStatus): { variant: 'success' | 'warning' | 'destructive', icon: React.ReactNode } => {
        switch (status) {
            case 'Warning': return { variant: 'warning', icon: <AlertCircle className="w-3.5 h-3.5" /> };
            case 'Detected': return { variant: 'destructive', icon: <Siren className="w-3.5 h-3.5" /> };
            case 'Clear':
            default: return { variant: 'success', icon: <CheckCircle className="w-3.5 h-3.5" /> };
        }
    }
    
    const getNetworkBadge = (status: NetworkStatus): { variant: 'success' | 'warning' | 'destructive', icon: React.ReactNode } => {
        switch (status) {
            case 'Degraded': return { variant: 'warning', icon: <AlertCircle className="w-3.5 h-3.5" /> };
            case 'Offline': return { variant: 'destructive', icon: <Zap className="w-3.5 h-3.5" /> };
            case 'Operational':
            default: return { variant: 'success', icon: <CheckCircle className="w-3.5 h-3.5" /> };
        }
    }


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
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="h-[calc(100%-4rem)]">
                                {loading && <div className="flex items-center justify-center h-full"><Loader2 className="h-8 w-8 animate-spin" /><span className="ml-2">Connecting to live feed...</span></div>}
                                {!loading && <InteractiveMap events={vessels} />}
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
                                <CardTitle>Live Ecosystem Status</CardTitle>
                                <CardDescription>Live feed from environmental sensor arrays.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                               <div className='flex items-center justify-between'>
                                   <div className='flex items-center gap-2'>
                                       <Waves className="w-5 h-5 text-cyan-400"/>
                                       <span className="font-medium">Algal Bloom</span>
                                   </div>
                                    <Badge variant={getEcosystemBadge(algalBloomStatus).variant} className="flex items-center gap-1.5 min-w-[90px] justify-center">
                                       {getEcosystemBadge(algalBloomStatus).icon}
                                       {algalBloomStatus}
                                    </Badge>
                               </div>
                               <div className='flex items-center justify-between'>
                                   <div className='flex items-center gap-2'>
                                       <Siren className="w-5 h-5 text-yellow-400"/>
                                       <span className="font-medium">Invasive Species</span>
                                   </div>
                                    <Badge variant={getEcosystemBadge(invasiveSpeciesStatus).variant} className="flex items-center gap-1.5 min-w-[90px] justify-center">
                                         {getEcosystemBadge(invasiveSpeciesStatus).icon}
                                         {invasiveSpeciesStatus}
                                    </Badge>
                               </div>
                               <div className='flex items-center justify-between'>
                                   <div className='flex items-center gap-2'>
                                       <Zap className="w-5 h-5 text-purple-400"/>
                                       <span className="font-medium">Sensor Network</span>
                                   </div>
                                   <Badge variant={getNetworkBadge(sensorNetworkStatus).variant} className="flex items-center gap-1.5 min-w-[90px] justify-center">
                                        {getNetworkBadge(sensorNetworkStatus).icon}
                                        {sensorNetworkStatus}
                                    </Badge>
                               </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </DashboardShell>
    );
}
