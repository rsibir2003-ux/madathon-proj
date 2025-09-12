'use client';

import {
  Activity,
  Droplet,
  Thermometer,
  Waves,
} from 'lucide-react';
import { KpiCard } from './kpi-card';
import { OceanHealthChart } from './ocean-health-chart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { oceanHealthData } from '@/lib/data';
import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';
import { RecentEventsTable } from './recent-events-table';


const InteractiveMap = dynamic(() => import('./interactive-map').then(mod => mod.InteractiveMap), {
    ssr: false,
    loading: () => <div className="h-[500px] w-full flex items-center justify-center"><Loader2 className="h-10 w-10 animate-spin text-primary" /></div>
});


export function Dashboard() {
    const latestData = oceanHealthData[oceanHealthData.length - 1];
    const prevData = oceanHealthData[oceanHealthData.length - 2];

    const getChangeType = (current: number, previous: number) => {
        if (current > previous) return 'increase';
        if (current < previous) return 'decrease';
        return 'increase'; // default
    }
    
    const monitoringEvents = oceanHealthData.map(d => ({
        vesselId: `VESSEL-${d.location_id}${Math.floor(Math.random()*1000)}`,
        latitude: 9.93 + (Math.random() - 0.5) * 2,
        longitude: 76.26 + (Math.random() - 0.5) * 2,
        timestamp: d.timestamp,
        vesselName: `Vessel ${d.location_id}`,
        vesselFlag: "IN",
        activity: "Fishing",
        speciesCaught: "Sardine",
        catchWeightKg: Math.floor(Math.random() * 500),
        alertStatus: ["Clear", "Warning", "Violation"][Math.floor(Math.random()*3)],
    }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Avg. Temperature"
          value={`${latestData.temperature_c}°C`}
          change={`${(latestData.temperature_c - prevData.temperature_c).toFixed(1)}°C`}
          changeType={getChangeType(latestData.temperature_c, prevData.temperature_c)}
          icon={<Thermometer className="h-5 w-5 text-muted-foreground" />}
        />
        <KpiCard
          title="Avg. Salinity"
          value={`${latestData.salinity_psu} PSU`}
          change={`${(latestData.salinity_psu - prevData.salinity_psu).toFixed(1)} PSU`}
          changeType={getChangeType(latestData.salinity_psu, prevData.salinity_psu)}
          icon={<Waves className="h-5 w-5 text-muted-foreground" />}
        />
        <KpiCard
          title="Avg. Oxygen"
          value={`${latestData.oxygen_mgL} mg/L`}
            change={`${(latestData.oxygen_mgL - prevData.oxygen_mgL).toFixed(1)} mg/L`}
            changeType={getChangeType(latestData.oxygen_mgL, prevData.oxygen_mgL)}
          icon={<Droplet className="h-5 w-5 text-muted-foreground" />}
        />
        <KpiCard
          title="Chlorophyll"
          value={`${latestData.chlorophyll_ugL} µg/L`}
            change={`${(latestData.chlorophyll_ugL - prevData.chlorophyll_ugL).toFixed(1)} µg/L`}
            changeType={getChangeType(latestData.chlorophyll_ugL, prevData.chlorophyll_ugL)}
          icon={<Activity className="h-5 w-5 text-muted-foreground" />}
        />
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Real-Time Monitoring Map</CardTitle>
          <CardDescription>
            Interactive map of live monitoring events. Click an event marker for details and AI analysis.
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[500px] w-full p-0">
            <InteractiveMap events={monitoringEvents} />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Ocean Health Trends</CardTitle>
            <CardDescription>
                A multi-parameter view of key oceanographic indicators over the last recorded period.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <OceanHealthChart />
          </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Recent Monitoring Events</CardTitle>
                <CardDescription>A log of the latest activities from monitored vessels and areas.</CardDescription>
            </CardHeader>
            <CardContent>
                <RecentEventsTable events={monitoringEvents.slice(-10).reverse()} />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
