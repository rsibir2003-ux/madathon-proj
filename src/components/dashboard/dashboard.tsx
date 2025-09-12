'use client';

import {
  Fish,
  Thermometer,
  Waves,
  Leaf,
} from 'lucide-react';
import { KpiCard } from '@/components/dashboard/kpi-card';
import { OceanHealthChart } from '@/components/dashboard/ocean-health-chart';
import { SpeciesSightingChart } from '@/components/dashboard/species-sighting-chart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { oceanHealthData } from '@/lib/data';
import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';

const MapWithNoSSR = dynamic(() => import('./mini-map'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center">
      <Loader2 className="h-10 w-10 animate-spin" />
    </div>
  ),
});

type Point = {
    Latitude: number;
    Longitude: number;
    Species: string;
    Date: string;
    Abundance_Count: number;
}

export function Dashboard() {
    const mapPoints = oceanHealthData.map(d => ({
        Latitude: 9.931233,
        Longitude: 76.267303,
        Species: 'Sardine',
        Date: d.timestamp,
        Abundance_Count: Math.floor(Math.random() * 1000),
    }));

  const avgTemp = (oceanHealthData.reduce((acc, item) => acc + item.temperature_c, 0) / oceanHealthData.length).toFixed(1);
  const avgSalinity = (oceanHealthData.reduce((acc, item) => acc + item.salinity_psu, 0) / oceanHealthData.length).toFixed(1);
  const avgOxygen = (oceanHealthData.reduce((acc, item) => acc + item.oxygen_mgL, 0) / oceanHealthData.length).toFixed(1);
  const avgChlorophyll = (oceanHealthData.reduce((acc, item) => acc + item.chlorophyll_ugL, 0) / oceanHealthData.length).toFixed(1);

  return (
    <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <KpiCard title="Avg. Temperature" value={`${avgTemp}°C`} change="+1.2%" changeType="increase" icon={<Thermometer className="h-5 w-5 text-muted-foreground" />} />
            <KpiCard title="Avg. Salinity" value={`${avgSalinity} PSU`} change="-0.5%" changeType="decrease" icon={<Waves className="h-5 w-5 text-muted-foreground" />} />
            <KpiCard title="Avg. Oxygen" value={`${avgOxygen} mg/L`} change="+2.1%" changeType="increase" icon={<Fish className="h-5 w-5 text-muted-foreground" />} />
            <KpiCard title="Avg. Chlorophyll" value={`${avgChlorophyll} µg/L`} change="+5.7%" changeType="increase" icon={<Leaf className="h-5 w-5 text-muted-foreground" />} />
        </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Ocean Health Trends</CardTitle>
            <CardDescription>A multi-parameter view of key oceanographic indicators over the last month.</CardDescription>
          </CardHeader>
          <CardContent>
            <OceanHealthChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Top Species Sightings</CardTitle>
            <CardDescription>A summary of the most frequently sighted species in the monitored area.</CardDescription>
          </CardHeader>
          <CardContent>
            <SpeciesSightingChart />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Spatial Data Points (Sample)</CardTitle>
          <CardDescription>A map view of recent data collection points near Kerala. Click points for details.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[450px] w-full rounded-md overflow-hidden border">
            <MapWithNoSSR points={mapPoints.slice(0, 500) as Point[]} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
