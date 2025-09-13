'use client';

import React, { useState, useMemo, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Loader2, Thermometer, Waves, Wind, Leaf, FlaskConical } from 'lucide-react';
import { oceanHealthDataBySite } from '@/lib/data';

const MiniMap = dynamic(() => import('./mini-map'), {
  ssr: false,
  loading: () => <div className="h-full w-full flex items-center justify-center"><Loader2 className="h-10 w-10 animate-spin" /></div>,
});

type SiteData = (typeof oceanHealthDataBySite)['kochi'];
type ChartData = {
  date: string;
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
      date: item.date,
      value: item[metric],
    }));
  }, [data, metric]);

  const { unit, color } = metricDetails[metric];
  const gradientId = `color-${metric}`;

  const yDomain = useMemo(() => {
    const values = chartData.map(d => d.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const padding = (max - min) * 0.1;
    return [Math.floor((min - padding) * 10) / 10, Math.ceil((max + padding) * 10) / 10];
  }, [chartData]);

  return (
    <ResponsiveContainer width="100%" height={250}>
      <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.4} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.2)" />
        <XAxis 
          dataKey="date" 
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
          tickLine={false} 
          axisLine={false}
          interval={14} // Show a tick every 2 weeks
        />
        <YAxis
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          domain={yDomain}
          tickFormatter={(value) => value.toFixed(1)}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'hsl(var(--background))',
            borderColor: 'hsl(var(--border))',
            borderRadius: 'var(--radius)',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
          }}
          labelStyle={{ color: 'hsl(var(--foreground))' }}
          formatter={(value: number) => [`${value.toFixed(2)} ${unit}`, null]}
        />
        <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2} fill={`url(#${gradientId})`} />
      </AreaChart>
    </ResponsiveContainer>
  );
};


export function Dashboard() {
  const [selectedSiteId, setSelectedSiteId] = useState<keyof typeof oceanHealthDataBySite>('kochi');
  const [activeMetric, setActiveMetric] = useState<Metric>('chlorophyll_ugL');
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
          <div className="h-[400px] w-full rounded-md overflow-hidden border border-border/20">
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
          <Tabs value={activeMetric} onValueChange={(value) => setActiveMetric(value as Metric)} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-4 h-auto flex-wrap gap-2 p-2 bg-card">
              {(Object.keys(metricDetails) as Metric[]).map((metric) => {
                const { label, icon: Icon } = metricDetails[metric];
                return (
                  <TabsTrigger key={metric} value={metric} className="flex-1 py-3 text-sm data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-none">
                    <Icon className="mr-2 h-5 w-5" />
                    {label}
                  </TabsTrigger>
                );
              })}
            </TabsList>
            <div className="pt-4">
              <SiteDataChart data={selectedSiteData} metric={activeMetric} />
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
