
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Loader2, Thermometer, Waves, ServerOff, Wifi } from 'lucide-react';
import { oceanHealthDataBySite } from '@/lib/data';
import axios from 'axios';
import { DashboardShell } from '@/components/dashboard-shell';

const MiniMap = dynamic(() => import('@/components/dashboard/mini-map'), {
  ssr: false,
  loading: () => <div className="h-full w-full flex items-center justify-center"><Loader2 className="h-10 w-10 animate-spin" /></div>,
});

type LiveDataPoint = {
    time: string;
    sst: number;
    // Add other potential fields from the real API here
};

type FormattedChartData = {
    date: string;
    value: number;
    unit: string;
};

const CustomTooltip = ({ active, payload, label }: any) => {  
  if (active && payload && payload.length) {
    return (
      <div className="bg-background/80 backdrop-blur-sm p-3 rounded-lg border border-border/20 shadow-lg">
        <p className="font-bold text-lg">{label}</p>
        <p className="text-sm" style={{ color: payload[0].stroke }}>{`Temperature: ${payload[0].value.toFixed(2)} °C`}</p>
      </div>
    );
  }
  return null;
};

const LiveDataChart = ({ data, metric }: { data: FormattedChartData[], metric: string }) => {
    const chartColor = "#f87171"; // Red for temperature
    const gradientId = `color-${metric}`;
  
    const yDomain = useMemo(() => {
      if (data.length === 0) return [0, 35];
      const values = data.map(d => d.value);
      const min = Math.min(...values);
      const max = Math.max(...values);
      const padding = (max - min) * 0.2;
      return [Math.max(0, Math.floor((min - padding))), Math.ceil((max + padding))];
    }, [data]);

    return (
        <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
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
                    interval="preserveStartEnd"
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
  const [chartData, setChartData] = useState<FormattedChartData[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [dataSource, setDataSource] = useState<'live' | 'fallback'>('live');

  const kochiSite = {
    id: 'kochi_ad08',
    name: 'NIOT Buoy AD08 (Kochi)',
    latitude: 10.49,
    longitude: 75.32,
  };

  useEffect(() => {
    const fetchData = async () => {
        setLoading(true);
        try {
            // This is a proxy to bypass CORS issues with the INCOIS server in a browser environment.
            // In a real production app, this fetch would be done on a server.
            const response = await axios.get('https://api.allorigins.win/get?url=https://www.incois.gov.in/portal/datainfo/mb_data.jsp?mb=AD08');
            const htmlText = response.data.contents;
            
            // This is a brittle way to parse HTML, but necessary for this demonstration
            const jsonDataString = htmlText.match(/var\s+jSON\s*=\s*(\[.*\]);/);
            
            if (!jsonDataString || !jsonDataString[1]) {
                throw new Error("Could not parse JSON data from INCOIS source.");
            }
            
            const liveData: LiveDataPoint[] = JSON.parse(jsonDataString[1]);
            
            const formattedData = liveData.map(item => ({
                date: new Date(item.time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                value: item.sst,
                unit: '°C'
            })).slice(-288); // Get last 24 hours (12 points/hr * 24hr)

            setChartData(formattedData);
            setDataSource('live');
        } catch (error) {
            console.error("Failed to fetch live data, using fallback.", error);
            // Fallback to simulated data
            const fallbackData = oceanHealthDataBySite.kochi.map(item => ({
                date: new Date(item.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                value: item.temperature_c,
                unit: '°C'
            }));
            setChartData(fallbackData.slice(-30)); // Show last 30 days
            setDataSource('fallback');
        } finally {
            setLoading(false);
            setLastUpdated(new Date());
        }
    };

    fetchData(); // Initial fetch
    const interval = setInterval(fetchData, 300000); // Fetch every 5 minutes

    return () => clearInterval(interval);
  }, []);

  return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <CardTitle>Live Ocean Sensor Feed: Kochi</CardTitle>
                            <CardDescription>
                                Near real-time sea surface temperature from NIOT Buoy AD08. Last updated: {lastUpdated.toLocaleString()}
                            </CardDescription>
                        </div>
                        <div className={`flex items-center gap-2 text-sm px-3 py-1.5 rounded-full ${dataSource === 'live' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                            {dataSource === 'live' ? <Wifi className="h-4 w-4" /> : <ServerOff className="h-4 w-4" />}
                            <span>{dataSource === 'live' ? 'Live Data Feed' : 'Showing Cached Data'}</span>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="h-[300px] w-full flex items-center justify-center">
                            <Loader2 className="h-8 w-8 animate-spin" />
                            <span className="ml-2">Fetching sensor data...</span>
                        </div>
                    ) : (
                        <LiveDataChart data={chartData} metric="temperature_c" />
                    )}
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                <CardTitle>Sensor Location</CardTitle>
                <CardDescription>Location of the NIOT buoy providing the live data feed.</CardDescription>
                </CardHeader>
                <CardContent>
                <div className="h-[400px] w-full rounded-md overflow-hidden border border-border/20">
                    <MiniMap sites={[kochiSite]} onSiteSelect={() => {}} selectedSiteId={kochiSite.id} />
                </div>
                </CardContent>
            </Card>
        </div>
  );
}

export default function DashboardPage() {
    return (
        <DashboardShell>
            <Dashboard />
        </DashboardShell>
    );
}
