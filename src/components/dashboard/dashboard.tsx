'use client';
// components/Dashboard.tsx (React + TypeScript + Tailwind)
// Requires: recharts, react-leaflet, leaflet, axios
import React, { useEffect, useState } from "react";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import dynamic from "next/dynamic";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Loader2 } from "lucide-react";
import { oceanHealthData } from "@/lib/data";
import 'leaflet/dist/leaflet.css';

const MapWithNoSSR = dynamic(() => import("./mini-map"), { ssr: false, loading: () => <div className="h-full w-full flex items-center justify-center"><Loader2 className="h-10 w-10 animate-spin" /></div> });

type Row = {
  Date: string;
  Latitude: number;
  Longitude: number;
  Sea_Temp_C: number;
  Salinity_PSU: number;
  Oxygen_mgL: number;
  Chlorophyll_mgM3: number;
  Species: string;
  Abundance_Count: number;
  Otolith_Shape_Index: number;
  eDNA_Match_Confidence: string;
};

export function Dashboard() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    // By default, use fallback data to avoid network errors if the API isn't running.
    // To enable the API call, you can change the condition below.
    const useApi = false; 

    const loadFallbackData = () => {
        const fallbackData = oceanHealthData.map(d => ({
          Date: d.timestamp,
          Latitude: 9.93,
          Longitude: 76.26,
          Sea_Temp_C: d.temperature_c,
          Salinity_PSU: d.salinity_psu,
          Oxygen_mgL: d.oxygen_mgL,
          Chlorophyll_mgM3: d.chlorophyll_ugL,
          Species: 'Sardine',
          Abundance_Count: Math.floor(Math.random() * 1000), // random fallback
          Otolith_Shape_Index: Math.random(), // random fallback
          eDNA_Match_Confidence: '90%',
        }));
        if (isMounted) {
            setRows(fallbackData as Row[]);
            setLoading(false);
        }
    }

    if (useApi) {
        axios.get("http://localhost:5000/api/data?per_page=500")
          .then(resp => {
            if (isMounted) {
                setRows(resp.data.data);
            }
          })
          .catch(err => {
            console.error("Failed to fetch data from API. Using fallback data.", err);
            loadFallbackData();
          })
          .finally(() => {
            if (isMounted) {
                setLoading(false);
            }
          });
    } else {
        loadFallbackData();
    }
    
    return () => {
        isMounted = false;
    };
  }, []);

  // aggregate daily mean temp sample for chart
  const daily = rows.reduce((acc: any, r) => {
    const date = r.Date.split('T')[0];
    acc[date] = acc[date] || { Date: date, Sea_Temp_C: 0, count: 0 };
    acc[date].Sea_Temp_C += parseFloat(r.Sea_Temp_C as unknown as string) || 0;
    acc[date].count += 1;
    return acc;
  }, {});
  
  const dailyArr = Object.values(daily).map((v: any) => ({ Date: v.Date, "Sea Temp": +(v.Sea_Temp_C / v.count).toFixed(2) }))
    .sort((a:any,b:any)=> a.Date.localeCompare(b.Date)).slice(-60);

  const topSpecies = rows.length > 0 ? [...new Set(rows.slice(0, 10).map(r => r.Species))].join(", ") : 'N/A';

  if (loading) {
    return <div className="h-full w-full flex items-center justify-center"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Sea Surface Temperature (last 60 days avg)</CardTitle>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dailyArr}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="Date" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="Sea Temp" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="mt-4 space-y-4 text-sm">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Records Loaded:</span>
                        <span className="font-semibold">{rows.length}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-muted-foreground">Top Species (sample):</span>
                        <span className="font-semibold truncate">{topSpecies}</span>
                    </div>
                </div>
            </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Spatial Data Points</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="h-[450px] w-full rounded-md overflow-hidden border">
                <MapWithNoSSR points={rows.slice(0,500)} />
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
