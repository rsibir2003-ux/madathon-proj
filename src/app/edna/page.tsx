import { DashboardShell } from '@/components/dashboard-shell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ednaData } from '@/lib/data';

export default function EdnaPage() {
  return (
    <DashboardShell>
      <Card>
        <CardHeader>
          <CardTitle>eDNA Data Management</CardTitle>
          <CardDescription>
            Manage and analyze environmental DNA (eDNA) sequences for species detection.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Sequence ID</TableHead>
                <TableHead>Collection Date</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Species Detected</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ednaData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell className="font-mono text-xs">{item.sequenceId}</TableCell>
                  <TableCell>{item.collectionDate}</TableCell>
                  <TableCell>{item.location}</TableCell>
                  <TableCell className="font-semibold">{item.speciesDetected}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
