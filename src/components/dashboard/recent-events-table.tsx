'use client';

import { oceanHealthData } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { MoreVertical } from 'lucide-react';
import { Button } from '../ui/button';

export function RecentEventsTable() {
    const recentEvents = oceanHealthData.slice(-10).reverse();

    const getStatusVariant = (status: string): "default" | "warning" | "destructive" | "success" => {
        switch (status) {
            case 'Violation':
                return 'destructive';
            case 'Warning':
                return 'warning';
            case 'Clear':
                return 'success';
            default:
                return 'default';
        }
    }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Vessel</TableHead>
          <TableHead>Activity</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>Species Caught</TableHead>
          <TableHead>Catch Weight</TableHead>
          <TableHead>Alert Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {recentEvents.map((event) => (
          <TableRow key={event.vesselId + event.timestamp}>
            <TableCell>
                <div className="font-medium">{event.vesselName}</div>
                <div className="text-xs text-muted-foreground">{event.vesselFlag} - {event.vesselId}</div>
            </TableCell>
            <TableCell>{event.activity}</TableCell>
            <TableCell>
                <div>{event.latitude.toFixed(4)}</div>
                <div>{event.longitude.toFixed(4)}</div>
            </TableCell>
            <TableCell>{event.speciesCaught || 'N/A'}</TableCell>
            <TableCell className="font-medium">
                {event.catchWeightKg > 0 ? `${event.catchWeightKg} kg` : 'N/A'}
            </TableCell>
            <TableCell>
              <Badge variant={getStatusVariant(event.alertStatus)}>{event.alertStatus}</Badge>
            </TableCell>
             <TableCell className="text-right">
                <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
