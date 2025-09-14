
'use client';

import { useState } from 'react';
import { DashboardShell } from '@/components/dashboard-shell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { otolithData, OtolithSample } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { KpiCard } from '@/components/kpi-card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));

const MarkerChart = ({ data }: { data: { name: string, value: number }[] }) => {
    return (
        <ChartContainer config={{}} className="h-[200px] w-full">
            <BarChart data={data} layout="vertical" margin={{ left: 10, right: 10 }}>
                <CartesianGrid horizontal={false} stroke="hsl(var(--border) / 0.2)" />
                <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} tickMargin={8} width={80} fontSize={12} />
                <XAxis type="number" hide />
                <Tooltip cursor={{ fill: 'hsl(var(--secondary))' }} content={<ChartTooltipContent indicator='dot' />} />
                <Bar dataKey="value" radius={4} fill="hsl(var(--primary))" />
            </BarChart>
        </ChartContainer>
    );
};

export default function OtolithsPage() {
  const [selectedSample, setSelectedSample] = useState<OtolithSample>(otolithData[0]);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = otolithData.filter(sample =>
    sample.species.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sample.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sample.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const img = imageMap.get(selectedSample.imageId);

  return (
    <DashboardShell>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
        {/* Master List */}
        <div className="lg:col-span-5 xl:col-span-4">
            <Card className="h-full flex flex-col">
                <CardHeader>
                    <CardTitle>Otolith Sample Archive</CardTitle>
                    <CardDescription>Select a sample to view its analysis dossier.</CardDescription>
                     <div className="relative pt-2">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Search samples..." 
                            className="pl-9"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </CardHeader>
                <CardContent className="flex-grow p-0 overflow-hidden">
                    <ScrollArea className="h-full">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Sample ID</TableHead>
                                    <TableHead>Species</TableHead>
                                    <TableHead>Age</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredData.map((sample) => (
                                    <TableRow 
                                        key={sample.id} 
                                        onClick={() => setSelectedSample(sample)}
                                        className={`cursor-pointer ${selectedSample.id === sample.id ? 'bg-primary/10' : ''}`}
                                    >
                                        <TableCell className="font-mono text-xs">{sample.id}</TableCell>
                                        <TableCell>
                                            <div className="font-medium">{sample.species}</div>
                                            <div className="text-xs text-muted-foreground">{sample.location}</div>
                                        </TableCell>
                                        <TableCell className="text-right">{sample.ageYears} yrs</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>
        
        {/* Detail View */}
        <div className="lg:col-span-7 xl:col-span-8">
             <Card>
                <CardHeader>
                    <CardTitle>Analysis Dossier: {selectedSample.id}</CardTitle>
                    <CardDescription>
                        Detailed morphometric and chemical analysis for a <span className="font-semibold text-foreground">{selectedSample.species}</span> sample from {selectedSample.location}.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {img && (
                            <div className="relative w-full aspect-video rounded-lg overflow-hidden border bg-secondary">
                                <Image
                                    src={img.imageUrl}
                                    alt={img.description}
                                    layout="fill"
                                    objectFit="cover"
                                    data-ai-hint={img.imageHint}
                                />
                            </div>
                        )}
                        <div className="grid grid-cols-2 gap-4">
                            <KpiCard title="Estimated Age" value={`${selectedSample.ageYears} years`} change="" changeType="neutral" />
                            <KpiCard title="Fish Length" value={`${selectedSample.lengthMm} mm`} change="" changeType="neutral" />
                            <KpiCard title="Fish Weight" value={`${selectedSample.weightG} g`} change="" changeType="neutral" />
                            <KpiCard title="Growth Rate" value={`${selectedSample.growthRateMmPerYear.toFixed(2)} mm/yr`} change="" changeType="neutral" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card>
                             <CardHeader>
                                <CardTitle className="text-base">Environmental Markers</CardTitle>
                                <CardDescription className="text-xs">Chemical ratios indicating habitat history.</CardDescription>
                             </CardHeader>
                             <CardContent>
                                <MarkerChart data={Object.entries(selectedSample.environmentalMarkers).map(([name, value]) => ({ name, value }))} />
                             </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Collection & Analysis Metadata</CardTitle>
                            </CardHeader>
                             <CardContent className="text-sm space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Collection Date:</span>
                                    <span>{selectedSample.collectionDate}</span>
                                </div>
                                 <div className="flex justify-between">
                                    <span className="text-muted-foreground">Analysis Date:</span>
                                    <span>{selectedSample.analysisDate}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Analyst:</span>
                                    <span>{selectedSample.analyst}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Location:</span>
                                    <span className="font-semibold">{selectedSample.location}</span>
                                </div>
                             </CardContent>
                        </Card>
                    </div>
                </CardContent>
             </Card>
        </div>

      </div>
    </DashboardShell>
  );
}
