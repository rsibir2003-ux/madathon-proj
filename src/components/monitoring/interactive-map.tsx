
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
    let bgColor = 'bg-gray-500';
    if (status === 'Violation') bgColor = 'bg-red-600';
    if (status === 'Warning') bgColor = 'bg-yellow-500';
    if (status === 'Clear') bgColor = 'bg-green-600';

    const iconMarkup = renderToStaticMarkup(
        <div className={`relative flex items-center justify-center w-6 h-6 rounded-full ${bgColor} border-2 border-white shadow-md animate-pulse`}>
         <div className="w-2 h-2 bg-white rounded-full"></div>
        </div>
      );
      
      return divIcon({
        html: iconMarkup,
        className: 'bg-transparent border-0',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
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
                map.fitBounds(bounds, { padding: [50, 50] });
            }
        }
    }, [events, map]);
    return null;
}

const InteractiveMapContent = ({ events }: InteractiveMapProps) => {
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    const [isAnalysisLoading, setIsAnalysisLoading] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<SupportRealTimeDecisionsOutput | null>(null);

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
            {events.map((event) => (
            <Marker key={event.vesselId} position={[event.latitude, event.longitude]} icon={getMarkerIcon(event.alertStatus)}>
                <Popup>
                    <div className="space-y-2 text-sm">
                        <div className="font-bold text-base">{event.vesselName}</div>
                        <div><span className="font-semibold">Vessel ID:</span> {event.vesselId} ({event.vesselFlag})</div>
                        <div><span className="font-semibold">Activity:</span> {event.activity}</div>
                        <div><span className="font-semibold">Status:</span> <Badge variant={getBadgeVariant(event.alertStatus)}>{event.alertStatus}</Badge></div>
                        {event.alertReason && <div className='text-yellow-400'><span className="font-semibold">Reason:</span> {event.alertReason}</div>}
                        <Button size="sm" className="w-full" onClick={() => handleAnalyze(event)}>Request AI Decision Support</Button>
                    </div>
                </Popup>
            </Marker>
            ))}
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
