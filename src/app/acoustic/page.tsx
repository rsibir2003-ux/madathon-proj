import { DashboardShell } from '@/components/dashboard-shell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { acousticData } from '@/lib/data';
import Image from 'next/image';

export default function AcousticPage() {
  return (
    <DashboardShell>
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Acoustic & Sonar Data</CardTitle>
            <CardDescription>
              Visualize acoustic backscatter data to analyze fish schools and biomass distribution.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative h-[400px] w-full rounded-lg border bg-muted flex items-center justify-center overflow-hidden">
                <Image 
                    src="https://picsum.photos/seed/sonar/1200/400"
                    alt="Sonar Heatmap"
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint="sonar heatmap"
                />
               <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="z-10 text-center p-4">
                <h3 className="text-2xl font-bold text-white">Sonar Echogram Visualization</h3>
                <p className="text-white/80">Advanced heatmap rendering will be implemented here.</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Acoustic Transect Data</CardTitle>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Transect ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Area</TableHead>
                    <TableHead>Frequency</TableHead>
                    <TableHead>Mean SV (dB)</TableHead>
                    <TableHead>Biomass Est. (tons)</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {acousticData.map((item) => (
                    <TableRow key={item.transectId}>
                        <TableCell className="font-medium">{item.transectId}</TableCell>
                        <TableCell>{item.date}</TableCell>
                        <TableCell>{item.area}</TableCell>
                        <TableCell>{item.frequency}</TableCell>
                        <TableCell>{item.svMean}</TableCell>
                        <TableCell className="font-semibold">{item.biomassEst}</TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
