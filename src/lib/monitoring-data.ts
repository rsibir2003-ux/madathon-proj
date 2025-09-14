export const environmentData = {
    waterTemp: 28.5,
    salinity: 34.2,
    ph: 8.1,
    windSpeed: 15,
    waveHeight: 1.2,
};

export type Event = {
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

export const vesselData = {
    totalVessels: 134,
    fuelConsumption: 4500, // Liters per day
    totalCatch: 12.5, // Tons
    events: [
        {
            vesselId: "IMO9876543",
            latitude: 9.98,
            longitude: 76.21,
            timestamp: "2024-05-21T10:00:00Z",
            vesselName: "Ocean Wanderer",
            vesselFlag: "IN",
            activity: "Trawling",
            speciesCaught: "Indian Mackerel",
            catchWeightKg: 540,
            alertStatus: 'Warning',
            alertReason: "Nearing restricted zone"
        },
        {
            vesselId: "IMO1234567",
            latitude: 9.85,
            longitude: 76.15,
            timestamp: "2024-05-21T10:05:00Z",
            vesselName: "Sea Eagle",
            vesselFlag: "LK",
            activity: "Long-lining",
            speciesCaught: null,
            catchWeightKg: 0,
            alertStatus: 'Violation',
            alertReason: "AIS disabled in protected area"
        },
        {
            vesselId: "IMO7654321",
            latitude: 10.05,
            longitude: 76.28,
            timestamp: "2024-05-21T09:55:00Z",
            vesselName: "Fisher's Dream",
            vesselFlag: "IN",
            activity: "Gillnetting",
            speciesCaught: "Sardines",
            catchWeightKg: 890,
            alertStatus: 'Clear',
        },
    ] as Event[],
};

export const iotData = [
    { id: "TAG-001A", type: "Bio-logger (Shark)", status: "Operational" as 'Operational' | 'Battery Low' | 'Signal Lost' | 'Maintenance' },
    { id: "TAG-002B", type: "Bio-logger (Tuna)", status: "Battery Low" as 'Operational' | 'Battery Low' | 'Signal Lost' | 'Maintenance' },
    { id: "SONDE-CBE-01", type: "Water Quality Sonde", status: "Operational" as 'Operational' | 'Battery Low' | 'Signal Lost' | 'Maintenance' },
    { id: "WMS-TRV-04", type: "Weather Mast", status: "Operational" as 'Operational' | 'Battery Low' | 'Signal Lost' | 'Maintenance' },
    { id: "SAT-TAG-08", type: "Satellite Tag (Turtle)", status: "Signal Lost" as 'Operational' | 'Battery Low' | 'Signal Lost' | 'Maintenance' },
];

export const ecosystemSignals = [
    { id: 'SIG001', source: 'eDNA', signal: 'Unidentified shark species detected', confidence: 85, timestamp: '2024-05-21T10:15:00Z' },
    { id: 'SIG002', source: 'Acoustic', signal: 'Marine mammal vocalization pattern match (Dolphin)', confidence: 92, timestamp: '2024-05-21T10:12:00Z' },
    { id: 'SIG003', source: 'Video', signal: 'Anomalous fish schooling behavior detected', confidence: 78, timestamp: '2024-05-21T10:10:00Z' },
    { id: 'SIG004', source: 'Remote Sensing', signal: 'Potential algae bloom forming (Chlorophyll spike)', confidence: 95, timestamp: '2024-05-21T09:30:00Z' },
];
