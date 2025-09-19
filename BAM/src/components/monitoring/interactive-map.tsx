
'use client'
import React, { useState, useEffect } from "react";
import { LatLngExpression } from 'leaflet';
import { Badge } from "@/components/ui/badge";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { handleRealTimeDecision } from "@/app/actions";
import { Loader2, Lightbulb, X } from "lucide-react";
import type { SupportRealTimeDecisionsOutput } from "@/ai/flows/support-real-time-decisions";
import { Separator } from "../ui/separator";
import 'leaflet/dist/leaflet.css';
import dynamic from "next/dynamic";

type AlertStatus = 'Clear' | 'Warning' | 'Violation';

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
    alertStatus: AlertStatus;
    alertReason?: string;
};

type InteractiveMapProps = {
    events: Event[];
};


const InteractiveMapContent = dynamic(() => import('@/components/monitoring/interactive-map-content'), {
    ssr: false,
    loading: () => <div className="h-full w-full flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /><span className="ml-2">Loading Map...</span></div>
});


export function InteractiveMap(props: InteractiveMapProps) {
    const center: [number, number] = props.events.length > 0 ? [props.events[0].latitude, props.events[0].longitude] : [9.93, 76.26];
    
    // We need to wrap MapContainer in a component that is dynamically imported with ssr: false
    // but MapContainer needs a defined height, which it gets from its parent.
    // So we render the parent here and dynamically load the content.
    return (
        <div style={{ height: "100%", width: "100%" }}>
            <InteractiveMapContent {...props} center={center} />
        </div>
    );
}
