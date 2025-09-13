'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';
import { OceanHealthChart } from './ocean-health-chart';
import { SpeciesSightingChart } from './species-sighting-chart';

const MiniMap = dynamic(() => import('./mini-map'), { 
    ssr: false,
    loading: () => <div className="h-full w-full flex items-center justify-center"><Loader2 className="h-10 w-10 animate-spin" /></div>
});

const mapPoints = [
    { Latitude: 9.93, Longitude: 76.26, Species: 'Sardine', Date: '2024-05-12', Abundance_Count: 500 },
    { Latitude: 10.5, Longitude: 76.0, Species: 'Mackerel', Date: '2024-05-11', Abundance_Count: 350 },
    { Latitude: 9.5, Longitude: 76.5, Species: 'Tuna', Date: '2024-05-10', Abundance_Count: 120 },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Ocean Health Dashboard</CardTitle>
                <CardDescription>Key parameter trends over the last 12 days.</CardDescription>
            </CardHeader>
            <CardContent>
                <OceanHealthChart />
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Recent Species Sightings</CardTitle>
                <CardDescription>Top 10 species by sighting count.</CardDescription>
            </CardHeader>
            <CardContent>
                <SpeciesSightingChart />
            </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Spatial Data Points</CardTitle>
            <CardDescription>Sample of recent data collection points.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="h-[450px] w-full rounded-md overflow-hidden border">
                <MiniMap points={mapPoints} />
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
