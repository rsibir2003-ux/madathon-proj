
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Loader2, Thermometer, Waves, Wind, Leaf, FlaskConical, Microscope, Info } from 'lucide-react';
import { oceanHealthDataBySite } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import axios from 'axios';
import { DashboardShell } from '@/components/dashboard-shell';
import { motion, AnimatePresence } from 'framer-motion';

const MiniMap = dynamic(() => import('@/components/dashboard/mini-map'), {
  ssr: false,
  loading: () => <div className="h-full w-full flex items-center justify-center"><Loader2 className="h-10 w-10 animate-spin" /></div>,
});

type SiteData = (typeof oceanHealthDataBySite)['kochi'];
type ChartData = {
  date: string;
  value: number;
};
type Metric = 'temperature_c' | 'salinity_psu' | 'oxygen_mgL' | 'chlorophyll_ugL' | 'turbidity_NTU' | 'nitrate_uM' | 'phosphate_uM' | 'silicate_uM';


const metricDetails: Record<Metric, { label: string; unit: string; icon: React.ElementType, color: string; chartColor: string; description: string; sensor: string; }> = {
  temperature_c: { label: 'Temperature', unit: '°C', icon: Thermometer, color: 'text-red-400', chartColor: '#f87171', description: 'Measures water heat level.', sensor: 'Thermistor Chain' },
  salinity_psu: { label: 'Salinity', unit: 'PSU', icon: Waves, color: 'text-blue-400', chartColor: '#60a5fa', description: 'Measures dissolved salt content.', sensor: 'Conductivity Sensor (CTD)' },
  oxygen_mgL: { label: 'Oxygen', unit: 'mg/L', icon: Wind, color: 'text-cyan-400', chartColor: '#22d3ee', description: 'Dissolved oxygen vital for marine life.', sensor: 'Optode Sensor' },
  chlorophyll_ugL: { label: 'Chlorophyll', unit: 'µg/L', icon: Leaf, color: 'text-green-400', chartColor: '#4ade80', description: 'Proxy for phytoplankton biomass.', sensor: 'Fluorometer' },
  turbidity_NTU: { label: 'Turbidity', unit: 'NTU', icon: Microscope, color: 'text-yellow-400', chartColor: '#facc15', description: 'Measures water clarity or haziness.', sensor: 'Turbidity Sensor (Nephelometer)' },
  nitrate_uM: { label: 'Nitrate', unit: 'µM', icon: FlaskConical, color: 'text-purple-400', chartColor: '#c084fc', description: 'Key nutrient for algal growth.', sensor: 'ISUS/SUNA Nitrate Sensor' },
  phosphate_uM: { label: 'Phosphate', unit: 'µM', icon: FlaskConical, color: 'text-pink-400', chartColor: '#f472b6', description: 'Essential nutrient for marine life.', sensor: 'Wet-lab Analyzer (e.g., ChemFIN)' },
  silicate_uM: { label: 'Silicate', unit: 'µM', icon: FlaskConical, color: 'text-orange-400', chartColor: '#fb923c', description: 'Nutrient for diatoms.', sensor: 'Wet-lab Analyzer' },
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
    const padding = (max - min) * 0.2 || 1;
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
          interval={Math.floor(chartData.length / 10)} 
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


function Dashboard() {
  const [selectedSiteId, setSelectedSiteId] = useState<keyof typeof oceanHealthDataBySite>('kochi');
  const [activeMetric, setActiveMetric] = useState<Metric>('temperature_c');
  const [lastUpdated, setLastUpdated] = useState(new Date());
  
  const [loading, setLoading] = useState(true);
  const [siteData, setSiteData] = useState(oceanHealthDataBySite);

  useEffect(() => {
    const timer = setInterval(() => setLastUpdated(new Date()), 60000); // Update every minute
    
    setLoading(false);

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
    <DashboardShell>
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <CardTitle>Oceanographic Conditions: {siteName}</CardTitle>
                            <CardDescription>
                                Displaying latest available survey data for the {region} region. Last updated: {lastUpdated.toLocaleDateString()}
                            </CardDescription>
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
                    <div className="relative pt-6 min-h-[320px]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeMetric}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                            <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between p-4 rounded-lg bg-secondary/30 mb-4">
                                <div>
                                    <h3 className="font-semibold text-lg">{metricDetails[activeMetric].label} Analysis</h3>
                                    <p className="text-sm text-muted-foreground">{metricDetails[activeMetric].description}</p>
                                </div>
                                <div className="text-sm text-right">
                                    <p className="font-semibold">Measurement Method:</p>
                                    <p className="text-muted-foreground">{metricDetails[activeMetric].sensor}</p>
                                </div>
                            </div>
                            <SiteDataChart data={selectedSiteData} metric={activeMetric} />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                </Tabs>
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                <CardTitle>All Monitoring Sites</CardTitle>
                <CardDescription>Select a monitoring site on the map to view its detailed oceanographic data.</CardDescription>
                </CardHeader>
                <CardContent>
                <div className="h-[400px] w-full rounded-md overflow-hidden border border-border/20">
                    <MiniMap sites={sites} onSiteSelect={setSelectedSiteId} selectedSiteId={selectedSiteId} />
                </div>
                </CardContent>
            </Card>
        </div>
    </DashboardShell>
  );
}

export default Dashboard;
