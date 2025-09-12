import { DashboardShell } from '@/components/dashboard-shell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { otolithData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function OtolithsPage() {
  const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));

  return (
    <DashboardShell>
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Otolith Image Analysis</CardTitle>
            <CardDescription>
              Visualize otolith shape, morphometrics, and associated metadata.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {otolithData.map((item) => {
                const img = imageMap.get(item.imageId);
                return (
                  <div key={item.id} className="group relative">
                    {img && (
                      <Image
                        src={img.imageUrl}
                        alt={img.description}
                        width={400}
                        height={300}
                        className="rounded-lg object-cover w-full h-full"
                        data-ai-hint={img.imageHint}
                      />
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity rounded-b-lg">
                      <p className="text-sm font-semibold">{item.species}</p>
                      <p className="text-xs">{item.location}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Otolith Collection Data</CardTitle>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Species</TableHead>
                    <TableHead>Collection Date</TableHead>
                    <TableHead>Location</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {otolithData.map((item) => (
                    <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.id}</TableCell>
                    <TableCell>{item.species}</TableCell>
                    <TableCell>{item.collectionDate}</TableCell>
                    <TableCell>{item.location}</TableCell>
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
