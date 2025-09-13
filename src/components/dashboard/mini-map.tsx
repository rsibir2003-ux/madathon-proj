'use client'
import React from "react";
import { MapContainer, TileLayer, CircleMarker, Tooltip } from "react-leaflet";
import { LatLngExpression } from "leaflet";

type Site = {
    id: string;
    name: string;
    latitude: number;
    longitude: number;
}

type MiniMapProps = {
    sites: Site[];
    onSiteSelect: (siteId: string) => void;
    selectedSiteId: string;
}

export default function MiniMap({ sites, onSiteSelect, selectedSiteId }: MiniMapProps) {
  const center: [number, number] = sites.length > 0 ? [sites[0].latitude, sites[0].longitude] : [9.93, 76.26];
  
  return (
    <MapContainer center={center} zoom={5} style={{ height: "100%", width: "100%" }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {sites.map((site) => {
        const isSelected = site.id === selectedSiteId;
        return (
            <CircleMarker 
                key={site.id} 
                center={[site.latitude, site.longitude]} 
                radius={isSelected ? 10 : 6}
                pathOptions={{ 
                    color: isSelected ? 'hsl(var(--primary))' : 'hsl(var(--primary) / 0.5)',
                    fillColor: isSelected ? 'hsl(var(--primary))' : 'hsl(var(--primary) / 0.5)',
                    fillOpacity: 0.8,
                    weight: isSelected ? 3 : 1
                }}
                eventHandlers={{
                    click: () => onSiteSelect(site.id),
                }}
            >
            <Tooltip>
                <div>
                <strong>{site.name}</strong>
                </div>
            </Tooltip>
            </CircleMarker>
        )
      })}
    </MapContainer>
  );
}