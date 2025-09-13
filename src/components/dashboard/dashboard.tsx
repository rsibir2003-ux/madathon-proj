'use client';

import React, { useState, useMemo, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Loader2, Thermometer, Waves, Wind, Leaf, FlaskConical } from 'lucide-react';
import { oceanHealthDataBySite } from '@/lib/data';

const MiniMap = dynamic(() => import('./mini-map'), {
  ssr: false,
  loading: () => <div className="h-full w-full flex items-center justify-center"><Loader2 className="h-10 w-10 animate-spin" /></div>,
});

type SiteData = (typeof oceanHealthDataBySite)['kochi'];
type ChartData = {
  month: string;
  value: number;
};
type Metric = 'temperature_c' | 'salinity_psu' | 'oxygen_mgL' | 'chlorophyll_ugL' | 'turbidity_NTU' | 'nitrate_uM' | 'phosphate_uM' | 'silicate_uM';


const metricDetails: Record<Metric, { label: string; unit: string; icon: React.ElementType, color: string }> = {
  temperature_c: { label: 'Temperature', unit: '°C', icon: Thermometer, color: 'hsl(var(--chart-1))' },
  salinity_psu: { label: 'Salinity', unit: 'PSU', icon: Waves, color: 'hsl(var(--chart-2))' },
  oxygen_mgL: { label: 'Oxygen', unit: 'mg/L', icon: Wind, color: 'hsl(var(--chart-3))' },
  chlorophyll_ugL: { label: 'Chlorophyll', unit: 'µg/L', icon: Leaf, color: 'hsl(var(--chart-4))' },
  turbidity_NTU: { label: 'Turbidity', unit: 'NTU', icon: Waves, color: 'hsl(var(--chart-5))' },
  nitrate_uM: { label: 'Nitrate', unit: 'µM', icon: FlaskConical, color: 'hsl(var(--chart-1))' },
  phosphate_uM: { label: 'Phosphate', unit: 'µM', icon: FlaskConical, color: 'hsl(var(--chart-2))' },
  silicate_uM: { label: 'Silicate', unit: 'µM', icon: FlaskConical, color: 'hsl(var(--chart-3))' },
};


const SiteDataChart = ({ data, metric }: { data: SiteData; metric: Metric }) => {
  const chartData: ChartData[] = useMemo(() => {
    return data.map(item => ({
      month: item.month,
      value: item[metric],
    }));
  }, [data, metric]);

  const { unit } = metricDetails[metric];
  const gradientId = `color-${metric}`;

  return (
    <ResponsiveContainer width="100%" height={250}>
      <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(var(--chart-3))" stopOpacity={0.4} />
            <stop offset="95%" stopColor="hsl(var(--chart-3))" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.2)" />
        <XAxis dataKey="month" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={false} />
        <YAxis
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          domain={['dataMin - 1', 'dataMax + 1']}
          tickFormatter={(value) => value.toFixed(1)}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'hsl(var(--background))',
            borderColor: 'hsl(var(--border))',
            borderRadius: 'var(--radius)',
          }}
          labelStyle={{ color: 'hsl(var(--foreground))' }}
          formatter={(value: number) => [`${value.toFixed(2)} ${unit}`, null]}
        />
        <Area type="monotone" dataKey="value" stroke="hsl(var(--chart-3))" strokeWidth={2} fill={`url(#${gradientId})`} />
      </AreaChart>
    </ResponsiveContainer>
  );
};


export function Dashboard() {
  const [selectedSiteId, setSelectedSiteId] = useState<keyof typeof oceanHealthDataBySite>('kochi');
  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setLastUpdated(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  
  const selectedSiteData = oceanHealthDataBySite[selectedSiteId];
  const siteDetails = Object.values(oceanHealthDataBySite).find(site => site[0].siteId === selectedSiteId);
  const siteName = siteDetails ? siteDetails[0].siteName : 'Unknown Site';
  const region = siteDetails ? siteDetails[0].region : 'Unknown Region';

  const sites = Object.values(oceanHealthDataBySite).map(site => ({
    id: site[0].siteId,
    name: site[0].siteName,
    latitude: site[0].latitude,
    longitude: site[0].longitude,
  }));

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Global Site Monitoring</CardTitle>
          <CardDescription>Select a monitoring site on the map to view detailed oceanographic data.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[400px] w-full rounded-md overflow-hidden border">
            <MiniMap sites={sites} onSiteSelect={setSelectedSiteId} selectedSiteId={selectedSiteId} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Site Details: {siteName}</CardTitle>
          <CardDescription>
            Real-time oceanographic data from {region}. Last updated: {lastUpdated.toLocaleTimeString()}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="temperature_c" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-8 h-auto flex-wrap">
              {(Object.keys(metricDetails) as Metric[]).map((metric) => {
                const { label, icon: Icon } = metricDetails[metric];
                return (
                  <TabsTrigger key={metric} value={metric} className="py-2">
                    <Icon className="mr-2 h-4 w-4" />
                    {label}
                  </TabsTrigger>
                );
              })}
            </TabsList>
            {(Object.keys(metricDetails) as Metric[]).map((metric) => (
              <TabsContent key={metric} value={metric} className="pt-4">
                <SiteDataChart data={selectedSiteData} metric={metric} />
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
