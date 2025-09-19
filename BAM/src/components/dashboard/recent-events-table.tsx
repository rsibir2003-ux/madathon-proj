
'use client';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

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
    alertStatus: string;
    alertReason?: string;
};

type RecentEventsTableProps = {
    events: Event[];
};

export function RecentEventsTable({ events }: RecentEventsTableProps) {
    const getBadgeVariant = (status: string): "destructive" | "warning" | "success" | "default" | "secondary" | "outline" | null | undefined => {
        if (status === 'Violation') return 'destructive';
        if (status === 'Warning') return 'warning';
        if (status === 'Clear') return 'success';
        return 'default';
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Vessel</TableHead>
                    <TableHead>Activity</TableHead>
                    <TableHead>Flag</TableHead>
                    <TableHead>Last Update</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {events.map((event) => (
                    <TableRow key={event.vesselId + event.timestamp}>
                        <TableCell>
                            <div className="font-medium">{event.vesselName}</div>
                            <div className="text-xs text-muted-foreground">{event.vesselId}</div>
                        </TableCell>
                        <TableCell>{event.activity}</TableCell>
                        <TableCell>{event.vesselFlag}</TableCell>
                        <TableCell>{new Date(event.timestamp).toLocaleTimeString()}</TableCell>
                        <TableCell className="text-center">
                            <Badge variant={getBadgeVariant(event.alertStatus)}>{event.alertStatus}</Badge>
                        </TableCell>
                    </TableRow>
                ))}
                 {events.length === 0 && (
                    <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center">
                            No vessel activity detected.
                        </TableCell>
                    </TableRow>
                )}
            </TableBody>
        </Table>
    );
}
