
'use client'
import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { divIcon, LatLngExpression } from 'leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import { Badge } from "@/components/ui/badge";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { handleRealTimeDecision } from "@/app/actions";
import { Loader2, Lightbulb, X } from "lucide-react";
import type { SupportRealTimeDecisionsOutput } from "@/ai/flows/support-real-time-decisions";
import { Separator } from "../ui/separator";
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import L from 'leaflet';
import 'leaflet.markercluster';

type Event = {
    vesselId: string;
    latitude: number;
    longitude: number;
    timestamp: string;
    vesselName: string;
    vesselFlag: string;
    activity: string;
    speciesCaught: string | null;
    catchWeightKg: number;
    alertStatus: 'Clear' | 'Warning' | 'Violation';
    alertReason?: string;
};

type InteractiveMapProps = {
    events: Event[];
};

const getMarkerIcon = (status: string) => {
    let color = 'var(--primary)';
    if (status === 'Violation') color = 'var(--destructive)';
    if (status === 'Warning') color = 'var(--accent)';
    
    const iconMarkup = renderToStaticMarkup(
        <div 
            className="relative flex items-center justify-center w-4 h-4 rounded-full border-2 border-white/80 shadow-lg"
            style={{ 
                backgroundColor: color,
                boxShadow: `0 0 8px 2px ${color}50`
            }}
        >
            <div 
                className="animate-pulse absolute w-full h-full rounded-full"
                style={{ backgroundColor: color, opacity: 0.5 }}
            ></div>
        </div>
    );
      
    return divIcon({
        html: iconMarkup,
        className: 'bg-transparent border-0',
        iconSize: [16, 16],
        iconAnchor: [8, 8],
    });
};

const getBadgeVariant = (status: string): "destructive" | "warning" | "success" | "default" | "secondary" | "outline" | null | undefined => {
    if (status === 'Violation') return 'destructive';
    if (status === 'Warning') return 'warning';
    if (status === 'Clear') return 'success';
    return 'default';
};

const MapUpdater = ({ events }: { events: Event[] }) => {
    const map = useMap();
    useEffect(() => {
        if (events.length > 0) {
            const bounds = events.map(e => [e.latitude, e.longitude] as LatLngExpression);
            if (bounds.length > 0) {
                map.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
            }
        }
    }, [events, map]);
    return null;
}

const InteractiveMapContent = ({ events }: InteractiveMapProps) => {
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    const [isAnalysisLoading, setIsAnalysisLoading] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<SupportRealTimeDecisionsOutput | null>(null);
    const map = useMap();

    const markers = L.markerClusterGroup({
        chunkedLoading: true,
        maxClusterRadius: 60,
        iconCreateFunction: function (cluster) {
            const childCount = cluster.getChildCount();
            let c = ' marker-cluster-';
            if (childCount < 10) {
                c += 'small';
            } else if (childCount < 100) {
                c += 'medium';
            } else {
                c += 'large';
            }
            return new L.DivIcon({ html: '<div><span>' + childCount + '</span></div>', className: 'marker-cluster' + c, iconSize: new L.Point(40, 40) });
        }
    });

    useEffect(() => {
        markers.clearLayers();
        events.forEach(event => {
            const marker = L.marker([event.latitude, event.longitude], { icon: getMarkerIcon(event.alertStatus) });
            marker.bindPopup(`
                <div class="space-y-2 text-sm text-foreground">
                    <div class="font-bold text-base">${event.vesselName}</div>
                    <div><span class="font-semibold">Vessel ID:</span> ${event.vesselId} (${event.vesselFlag})</div>
                    <div><span class="font-semibold">Activity:</span> ${event.activity}</div>
                    <div><span class="font-semibold">Status:</span> <span class="px-2 py-0.5 rounded-full text-xs font-semibold" style="background-color: ${event.alertStatus === 'Violation' ? 'var(--destructive-foreground)' : 'var(--secondary)'}; color: ${event.alertStatus === 'Violation' ? 'var(--destructive)' : 'var(--secondary-foreground)'}">${event.alertStatus}</span></div>
                    ${event.alertReason ? `<div class="text-yellow-400"><span class="font-semibold">Reason:</span> ${event.alertReason}</div>` : ''}
                    <button class="w-full text-center p-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90" onclick="document.getElementById('ai-analyze-btn-${event.vesselId}').click()">Request AI Mission Support</button>
                </div>
            `);
             markers.addLayer(marker);
        });
        map.addLayer(markers);

        return () => {
             if (map.hasLayer(markers)) {
                map.removeLayer(markers);
            }
        };

    }, [events, map]);


    const handleAnalyze = async (event: Event) => {
        setIsAnalysisLoading(true);
        setAnalysisResult(null);
        setSelectedEvent(event);
        try {
            const result = await handleRealTimeDecision({
                eventDescription: `Vessel ${event.vesselName} (${event.vesselId}) reported ${event.activity} activity.`,
                oceanographicData: `Location: ${event.latitude}, ${event.longitude}. Status: ${event.alertStatus}. Reason: ${event.alertReason}`,
                fisheriesData: `Vessel has a history of operating in restricted zones.`
            });
            setAnalysisResult(result);
        } catch (error) {
            console.error("Failed to analyze event:", error);
        } finally {
            setIsAnalysisLoading(false);
        }
    };

    const handleCloseDialog = () => {
        setSelectedEvent(null);
        setAnalysisResult(null);
    }
    
    return (
        <>
            {/* Hidden buttons to be triggered from Leaflet popups */}
            <div style={{ display: 'none' }}>
                {events.map(event => (
                    <button key={event.vesselId} id={`ai-analyze-btn-${event.vesselId}`} onClick={() => handleAnalyze(event)} />
                ))}
            </div>
            
            <MapUpdater events={events} />
            <Dialog open={!!selectedEvent} onOpenChange={(isOpen) => !isOpen && handleCloseDialog()}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle>AI Mission Support</DialogTitle>
                        <DialogDescription>
                            AI-powered analysis for event involving vessel {selectedEvent?.vesselName}.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                        {isAnalysisLoading && <div className="flex items-center justify-center h-40"><Loader2 className="h-8 w-8 animate-spin" /></div>}
                        {analysisResult && (
                             <div className="space-y-4">
                                <div className="p-4 bg-primary/10 border-l-4 border-primary">
                                    <h4 className="font-semibold flex items-center gap-2 text-primary"><Lightbulb /> Recommended Action</h4>
                                    <p className="mt-1 text-lg font-semibold">{analysisResult.recommendation}</p>
                                </div>
                                <Separator/>
                                <div>
                                    <h4 className="font-semibold">Rationale</h4>
                                    <p className="text-sm text-muted-foreground mt-1 whitespace-pre-wrap">{analysisResult.rationale}</p>
                                </div>
                             </div>
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}

export function InteractiveMap(props: InteractiveMapProps) {
    const center: [number, number] = props.events.length > 0 ? [props.events[0].latitude, props.events[0].longitude] : [9.93, 76.26];
    
    return (
        <MapContainer center={center} zoom={8} style={{ height: "100%", width: "100%" }}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            <InteractiveMapContent {...props} />
        </MapContainer>
    );
}
