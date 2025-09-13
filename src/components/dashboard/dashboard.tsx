'use client';

import {
  Activity,
  Droplet,
  Thermometer,
  Waves,
} from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { KpiCard } from './kpi-card';
import { OceanHealthChart } from './ocean-health-chart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { oceanHealthData as initialOceanHealthData } from '@/lib/data';
import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';
import { RecentEventsTable } from './recent-events-table';

type Event = {
    vesselId: string;
    latitude: number;
    longitude: number;
    timestamp: string;
    vesselName: string;
    vesselFlag: string;
    activity: string;
    speciesCaught: string | null;
    catchWeightKg: number;
    alertStatus: string;
    alertReason?: string;
};

const InteractiveMap = dynamic(() => import('./interactive-map').then(mod => mod.InteractiveMap), {
    ssr: false,
    loading: () => <div className="h-[500px] w-full flex items-center justify-center"><Loader2 className="h-10 w-10 animate-spin text-primary" /></div>
});


const generateMonitoringEvent = (dataPoint: any): Event => ({
    vesselId: `VESSEL-${dataPoint.location_id}${Math.floor(Math.random() * 1000)}`,
    latitude: 9.93 + (Math.random() - 0.5) * 2,
    longitude: 76.26 + (Math.random() - 0.5) * 2,
    timestamp: new Date().toISOString(),
    vesselName: `Vessel ${dataPoint.location_id}`,
    vesselFlag: "IN",
    activity: ["Fishing", "Patrolling", "Anchored", "Transiting"][Math.floor(Math.random() * 4)],
    speciesCaught: "Sardine",
    catchWeightKg: Math.floor(Math.random() * 500),
    alertStatus: ["Clear", "Warning", "Violation"][Math.floor(Math.random()*3)],
});

const fluctuateData = (data: any[]) => {
    return data.map(d => ({
        ...d,
        temperature_c: parseFloat((d.temperature_c + (Math.random() - 0.5) * 0.2).toFixed(1)),
        salinity_psu: parseFloat((d.salinity_psu + (Math.random() - 0.5) * 0.1).toFixed(1)),
        oxygen_mgL: parseFloat((d.oxygen_mgL + (Math.random() - 0.5) * 0.1).toFixed(1)),
        chlorophyll_ugL: parseFloat((d.chlorophyll_ugL + (Math.random() - 0.5) * 0.2).toFixed(1)),
    }));
};

export function Dashboard() {
    const [oceanHealthData, setOceanHealthData] = useState(initialOceanHealthData);
    const [monitoringEvents, setMonitoringEvents] = useState<Event[]>([]);

    useEffect(() => {
        const interval = setInterval(() => {
            // Fluctuate ocean health data
            const newHealthData = fluctuateData(oceanHealthData);
            setOceanHealthData(newHealthData);

            // Generate new set of monitoring events
            const newMonitoringEvents = newHealthData.map(generateMonitoringEvent);
            setMonitoringEvents(newMonitoringEvents);

        }, 5000); // Update every 5 seconds

        // Initial load
        setMonitoringEvents(initialOceanHealthData.map(generateMonitoringEvent));
        
        return () => clearInterval(interval);
    }, [oceanHealthData]);


    const latestData = oceanHealthData[oceanHealthData.length - 1];
    const prevData = oceanHealthData[oceanHealthData.length - 2];

    const getChangeType = (current: number, previous: number) => {
        if (current > previous) return 'increase';
        if (current < previous) return 'decrease';
        return 'increase'; // default
    }
    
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
            Interactive map of live monitoring events. Data updates every 5 seconds.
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
