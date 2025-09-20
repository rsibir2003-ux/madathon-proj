'use client';

import React, { useState, useMemo, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Loader2, Thermometer, Waves, Wind, Leaf, FlaskConical } from 'lucide-react';
import { oceanHealthDataBySite } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import axios from 'axios';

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


const metricDetails: Record<Metric, { label: string; unit: string; icon: React.ElementType, color: string, chartColor: string }> = {
  temperature_c: { label: 'Temperature', unit: '°C', icon: Thermometer, color: 'text-red-400', chartColor: '#f87171' },
  salinity_psu: { label: 'Salinity', unit: 'PSU', icon: Waves, color: 'text-blue-400', chartColor: '#60a5fa' },
  oxygen_mgL: { label: 'Oxygen', unit: 'mg/L', icon: Wind, color: 'text-cyan-400', chartColor: '#22d3ee' },
  chlorophyll_ugL: { label: 'Chlorophyll', unit: 'µg/L', icon: Leaf, color: 'text-green-400', chartColor: '#4ade80' },
  turbidity_NTU: { label: 'Turbidity', unit: 'NTU', icon: Waves, color: 'text-yellow-400', chartColor: '#facc15' },
  nitrate_uM: { label: 'Nitrate', unit: 'µM', icon: FlaskConical, color: 'text-purple-400', chartColor: '#c084fc' },
  phosphate_uM: { label: 'Phosphate', unit: 'µM', icon: FlaskConical, color: 'text-pink-400', chartColor: '#f472b6' },
  silicate_uM: { label: 'Silicate', unit: 'µM', icon: FlaskConical, color: 'text-orange-400', chartColor: '#fb923c' },
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background/80 backdrop-blur-sm p-3 rounded-lg border border-border/20 shadow-lg">
        <p className="font-bold text-lg">{label}</p>
        <p className="text-sm" style={{ color: payload[0].stroke }}>{`${payload[0].value.toFixed(2)} ${payload[0].payload.unit}`}</p>
      </div>
    );
  }
  return null;
};

const SiteDataChart = ({ data, metric }: { data: SiteData; metric: Metric }) => {
  const { unit, chartColor } = metricDetails[metric];
  
  const chartData = useMemo(() => {
    return data.map(item => ({
      date: new Date(item.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      value: item[metric],
      unit: unit,
    }));
  }, [data, metric, unit]);

  const gradientId = `color-${metric}`;

  const yDomain = useMemo(() => {
    const values = chartData.map(d => d.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const padding = (max - min) * 0.2;
    return [Math.max(0, Math.floor((min - padding) * 10) / 10), Math.ceil((max + padding) * 10) / 10];
  }, [chartData]);

  return (
    <ResponsiveContainer width="100%" height={250}>
      <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={chartColor} stopOpacity={0.4} />
            <stop offset="95%" stopColor={chartColor} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.1)" />
        <XAxis 
          dataKey="date" 
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
          tickLine={false} 
          axisLine={false}
          interval={14} 
        />
        <YAxis
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          domain={yDomain}
          tickFormatter={(value) => value.toFixed(1)}
        />
        <Tooltip
          content={<CustomTooltip />}
          cursor={{ stroke: 'hsl(var(--foreground))', strokeWidth: 1, strokeDasharray: '3 3' }}
        />
        <Area type="monotone" dataKey="value" stroke={chartColor} strokeWidth={2} fill={`url(#${gradientId})`} />
      </AreaChart>
    </ResponsiveContainer>
  );
};


export function Dashboard() {
  const [selectedSiteId, setSelectedSiteId] = useState<keyof typeof oceanHealthDataBySite>('kochi');
  const [activeMetric, setActiveMetric] = useState<Metric>('temperature_c');
  const [lastUpdated, setLastUpdated] = useState(new Date());
  
  const [loading, setLoading] = useState(true);
  const [siteData, setSiteData] = useState(oceanHealthDataBySite);

  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(String(currentYear));
  const [selectedMonth, setSelectedMonth] = useState(String(new Date().getMonth()));

  const years = Array.from({ length: 5 }, (_, i) => String(currentYear - i));
  const months = Array.from({ length: 12 }, (_, i) => ({
    value: String(i),
    label: new Date(0, i).toLocaleString('default', { month: 'long' }),
  }));

  useEffect(() => {
    const timer = setInterval(() => setLastUpdated(new Date()), 1000);
    
    setLoading(true);
    axios.get("https://storage.googleapis.com/dataskill-temp/ocean_health_data.json")
      .then(resp => {
        setSiteData(resp.data);
      })
      .catch(err => {
        console.error("Failed to fetch real data from API. Using fallback data.", err);
        setSiteData(oceanHealthDataBySite); // fallback
      })
      .finally(() => {
        setLoading(false);
      });

    return () => clearInterval(timer);
  }, []);
  
  const selectedSiteData = siteData[selectedSiteId];
  const siteDetails = Object.values(siteData).find(site => site[0].siteId === selectedSiteId);
  const siteName = siteDetails ? siteDetails[0].siteName : 'Unknown Site';
  const region = siteDetails ? siteDetails[0].region : 'Unknown Region';

  const sites = Object.values(siteData).map(site => ({
    id: site[0].siteId,
    name: site[0].siteName,
    latitude: site[0].latitude,
    longitude: site[0].longitude,
  }));

  if (loading) {
    return <div className="h-full w-full flex items-center justify-center"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <CardTitle>Site Details: {siteName}</CardTitle>
                    <CardDescription>
                        Real-time oceanographic data from {region}. Last updated: {lastUpdated.toLocaleTimeString()}
                    </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                    <Select value={selectedYear} onValueChange={setSelectedYear}>
                        <SelectTrigger className="w-[120px]">
                            <SelectValue placeholder="Year" />
                        </SelectTrigger>
                        <SelectContent>
                            {years.map(year => <SelectItem key={year} value={year}>{year}</SelectItem>)}
                        </SelectContent>
                    </Select>
                     <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                        <SelectTrigger className="w-[150px]">
                            <SelectValue placeholder="Month" />
                        </SelectTrigger>
                        <SelectContent>
                            {months.map(month => <SelectItem key={month.value} value={month.value}>{month.label}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeMetric} onValueChange={(value) => setActiveMetric(value as Metric)} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-8 h-auto flex-wrap gap-2 p-2 bg-card">
              {(Object.keys(metricDetails) as Metric[]).map((metric) => {
                const { label, icon: Icon, color } = metricDetails[metric];
                return (
                  <TabsTrigger key={metric} value={metric} className={`flex-1 py-3 text-sm data-[state=active]:bg-primary/10 data-[state=active]:shadow-none data-[state=active]:${color}`}>
                    <Icon className="mr-2 h-5 w-5" />
                    {label}
                  </TabsTrigger>
                );
              })}
            </TabsList>
            <div className="pt-6">
              <SiteDataChart data={selectedSiteData} metric={activeMetric} />
            </div>
          </Tabs>
        </CardContent>
      </Card>
      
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
    </div>
  );
}
