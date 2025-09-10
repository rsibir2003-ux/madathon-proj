'use client'
// components/MiniMap.tsx (React + TypeScript + react-leaflet)
// Simple point map; for heatmap library integration, replace with heat plugin
import React from "react";
import { MapContainer, TileLayer, CircleMarker, Tooltip } from "react-leaflet";

type Point = {
    Latitude: number;
    Longitude: number;
    Species: string;
    Date: string;
    Abundance_Count: number;
}

export default function MiniMap({ points } : { points: Point[] }) {
  const center: [number, number] = points.length > 0 ? [points[0].Latitude, points[0].Longitude] : [15.49, 73.82]; // Changed from [9.95, 76.28]
  
  return (
    <MapContainer center={center} zoom={7} style={{ height: "100%", width: "100%" }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {points.map((p, idx) => (
        <CircleMarker 
          key={idx} 
          center={[p.Latitude, p.Longitude]} 
          radius={5}
          pathOptions={{ color: 'hsl(var(--primary))', fillColor: 'hsl(var(--primary))', fillOpacity: 0.7 }}
        >
          <Tooltip>
            <div>
              <div><strong>{p.Species}</strong></div>
              <div>{new Date(p.Date).toLocaleDateString()}</div>
              <div>Abundance: {p.Abundance_Count}</div>
            </div>
          </Tooltip>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
