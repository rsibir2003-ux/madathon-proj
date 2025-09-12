import { DashboardShell } from '@/components/dashboard-shell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { speciesData } from '@/lib/species-data';
import { Badge } from '@/components/ui/badge';

export default function TaxonomyPage() {
  return (
    <DashboardShell>
      <Card>
        <CardHeader>
          <CardTitle>Taxonomic Classification Database</CardTitle>
          <CardDescription>
            Browse and manage the comprehensive taxonomic hierarchy of commercial marine species.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Species ID</TableHead>
                <TableHead>Common Name</TableHead>
                <TableHead>Scientific Name</TableHead>
                <TableHead>Avg. Size (kg)</TableHead>
                <TableHead>Temp. Range (°C)</TableHead>
                <TableHead>IUCN Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {speciesData.map((item) => (
                <TableRow key={item.speciesId}>
                  <TableCell className="font-mono text-xs">{item.speciesId}</TableCell>
                  <TableCell className="font-medium">{item.commonName}</TableCell>
                  <TableCell className="italic">{item.scientificName}</TableCell>
                  <TableCell>{item.avgSizeKg}</TableCell>
                  <TableCell>{`${item.preferredTempRangeC[0]} - ${item.preferredTempRangeC[1]}`}</TableCell>
                  <TableCell>
                    <Badge variant={item.iucnStatus === 'Unknown' ? 'secondary' : 'default'}>
                      {item.iucnStatus}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
