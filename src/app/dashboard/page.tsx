
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Loader2, Info } from 'lucide-react';
import axios from 'axios';
import { DashboardShell } from '@/components/dashboard-shell';

const MiniMap = dynamic(() => import('@/components/dashboard/mini-map'), {
  ssr: false,
  loading: () => <div className="h-full w-full flex items-center justify-center"><Loader2 className="h-10 w-10 animate-spin" /></div>,
});

type BuoyDataPoint = [string, number]; // [time, sea_surface_temperature]
type FormattedChartData = {
    time: string;
    temperature: number;
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background/80 backdrop-blur-sm p-3 rounded-lg border border-border/20 shadow-lg">
        <p className="font-bold text-lg">{label}</p>
        <p className="text-sm" style={{ color: payload[0].stroke }}>
            {`Temperature: ${payload[0].value.toFixed(2)} °C`}
        </p>
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
    const [buoyData, setBuoyData] = useState<FormattedChartData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [lastUpdated, setLastUpdated] = useState(new Date());

    // This buoy is in the Arabian Sea, off the coast of Kochi, maintained by NIOT, India.
    const BUOY_ID = 'niot_ad08_20160105'; 
    const BUOY_LAT = 9.98; // Approximate latitude for Kochi buoy
    const BUOY_LON = 75.83; // Approximate longitude for Kochi buoy
    const BUOY_NAME = "NIOT AD08 Kochi Buoy";
    // Using a public proxy for ERDDAP to avoid CORS issues. This endpoint fetches temp data for the last day.
    const BUOY_API_URL = `https://erddap.ifremer.fr/erddap/tabledap/${BUOY_ID}.json?time,sea_surface_temperature&time>=now-1day`;

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await axios.get(BUOY_API_URL);
                const rawData = response.data.table.rows;
                
                const formattedData: FormattedChartData[] = rawData.map((point: BuoyDataPoint) => ({
                    time: new Date(point[0]).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                    temperature: point[1],
                })).slice(-100); // Get latest 100 points

                if (formattedData.length === 0) {
                     throw new Error("No recent data available from the sensor.");
                }

                setBuoyData(formattedData);
                setLastUpdated(new Date());
            } catch (err) {
                console.error("Failed to fetch real buoy data:", err);
                setError("Could not retrieve live data. Please check sensor status or network.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        const interval = setInterval(fetchData, 300000); // Refresh every 5 minutes

        return () => clearInterval(interval);
    }, [BUOY_API_URL]);

    const yDomain = useMemo(() => {
        if (buoyData.length === 0) return ['auto', 'auto'];
        const values = buoyData.map(d => d.temperature);
        const min = Math.min(...values);
        const max = Math.max(...values);
        const padding = (max - min) * 0.2 || 0.5;
        return [Math.floor((min - padding) * 10) / 10, Math.ceil((max + padding) * 10) / 10];
    }, [buoyData]);
    
    const sites = [{
        id: BUOY_ID,
        name: BUOY_NAME,
        latitude: BUOY_LAT,
        longitude: BUOY_LON
    }];

  return (
    <DashboardShell>
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Live Ocean Sensor Feed: {BUOY_NAME}</CardTitle>
                    <CardDescription>
                        Real-time sea surface temperature from buoy <span className="font-mono">{BUOY_ID}</span> off the Kochi coast. Last updated: {lastUpdated.toLocaleTimeString()}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {loading && buoyData.length === 0 ? (
                         <div className="h-[250px] w-full flex items-center justify-center">
                            <Loader2 className="h-10 w-10 animate-spin" />
                            <span className="ml-4 text-muted-foreground">Connecting to live sensor feed...</span>
                        </div>
                    ) : error ? (
                        <div className="h-[250px] w-full flex items-center justify-center text-destructive">
                            <Info className="h-6 w-6 mr-4" />
                            <span>{error}</span>
                        </div>
                    ) : (
                        <ResponsiveContainer width="100%" height={250}>
                            <AreaChart data={buoyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.1)" />
                                <XAxis 
                                    dataKey="time" 
                                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                                    tickLine={false} 
                                    axisLine={false}
                                    interval={Math.floor(buoyData.length / 6)}
                                />
                                <YAxis
                                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                                    tickLine={false}
                                    axisLine={false}
                                    domain={yDomain}
                                    tickFormatter={(value) => `${value.toFixed(1)}°C`}
                                />
                                <Tooltip content={<CustomTooltip />} />
                                <Area type="monotone" dataKey="temperature" stroke="hsl(var(--chart-1))" strokeWidth={2} fill="url(#tempGradient)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    )}
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                <CardTitle>Sensor Location</CardTitle>
                <CardDescription>Physical location of the <span className="font-mono">{BUOY_ID}</span> buoy in the Arabian Sea.</CardDescription>
                </CardHeader>
                <CardContent>
                <div className="h-[400px] w-full rounded-md overflow-hidden border border-border/20">
                    <MiniMap sites={sites} onSiteSelect={() => {}} selectedSiteId={BUOY_ID} />
                </div>
                </CardContent>
            </Card>
        </div>
    </DashboardShell>
  );
}
