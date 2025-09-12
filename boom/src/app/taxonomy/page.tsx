import { DashboardShell } from '@/components/dashboard-shell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { taxonomyData } from '@/lib/data';

export default function TaxonomyPage() {
  return (
    <DashboardShell>
      <Card>
        <CardHeader>
          <CardTitle>Taxonomic Classification</CardTitle>
          <CardDescription>
            Browse and manage the taxonomic hierarchy of marine species.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Kingdom</TableHead>
                <TableHead>Phylum</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Order</TableHead>
                <TableHead>Family</TableHead>
                <TableHead>Genus</TableHead>
                <TableHead>Species</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {taxonomyData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell>{item.kingdom}</TableCell>
                  <TableCell>{item.phylum}</TableCell>
                  <TableCell>{item.class}</TableCell>
                  <TableCell>{item.order}</TableCell>
                  <TableCell>{item.family}</TableCell>
                  <TableCell>{item.genus}</TableCell>
                  <TableCell>{item.species}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
