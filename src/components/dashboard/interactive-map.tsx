
'use client'
import React, { useEffect } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import { divIcon, LatLngExpression } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import L from 'leaflet';
import 'leaflet.markercluster';

type Vessel = {
    id: string;
    name: string;
    lat: number;
    lng: number;
    typ: string;
    status: string;
    trail: [number, number][];
};

type InteractiveMapProps = {
    vessels: Vessel[];
};

const getStatusColor = (status: string) => {
    if (status === 'alert') return 'var(--danger)';
    if (status === 'watch') return 'var(--warn)';
    return 'var(--accent)';
}

const makeIcon = (status: string) => {
    const color = getStatusColor(status);
    const html = `<div class="pulse" style="background:${color}"></div>`;
    return divIcon({ html, className: 'ai-icon', iconSize: [18, 18], iconAnchor: [9, 9] });
};

const MapUpdater = ({ vessels }: { vessels: Vessel[] }) => {
    const map = useMap();

    useEffect(() => {
        const markers = L.markerClusterGroup({ chunkedLoading: true, maxClusterRadius: 60 });
        
        for (const v of vessels) {
            const ic = makeIcon(v.status);
            const m = L.marker([v.lat, v.lng], { icon: ic });
            m.bindTooltip(`<b>${v.name}</b><br/>Type: ${v.typ}<br/>Status: ${v.status}`);
            const popupContent = `
                <div style='color:#cfe9ff;font-size:13px'>
                    <b>${v.name}</b><br/>
                    Type: ${v.typ}<br/>
                    Status: ${v.status}
                    <div style='margin-top:8px'>
                        <button onclick="window.flag('${v.id}')">Flag</button> 
                        <button onclick="window.track('${v.id}')">Track</button>
                    </div>
                </div>`;
            m.bindPopup(popupContent);
            markers.addLayer(m);

            if (v.trail.length > 1) {
                const color = getStatusColor(v.status);
                const pl = L.polyline(v.trail as LatLngExpression[], { weight: 2, opacity: 0.6, color: color });
                markers.addLayer(pl);
            }
        }
        
        map.addLayer(markers);

        return () => {
            map.removeLayer(markers);
        }
    }, [vessels, map]);

    return null;
}

export function InteractiveMap({ vessels }: InteractiveMapProps) {
    
    useEffect(() => {
        (window as any).flag = (id: string) => console.log(`Flagging ${id}`);
        (window as any).track = (id: string) => console.log(`Tracking ${id}`);
    },[])

    return (
        <MapContainer center={[20.5, 79.0]} zoom={4} style={{ height: "100%", width: "100%" }} zoomControl={false}>
            <TileLayer
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                attribution=''
            />
            <MapUpdater vessels={vessels} />
        </MapContainer>
    );
}
