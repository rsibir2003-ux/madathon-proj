
'use client';

import { useState } from 'react';
import { DashboardShell } from '@/components/dashboard-shell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { speciesData, Species } from '@/lib/species-data';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { KpiCard } from '@/components/dashboard/kpi-card';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';

const getIucnStatusVariant = (status: string) => {
  switch (status.toLowerCase()) {
    case 'vulnerable':
    case 'endangered':
    case 'critically endangered':
      return 'destructive';
    case 'near threatened':
      return 'warning';
    case 'least concern':
      return 'success';
    default:
      return 'secondary';
  }
};

const EnvironmentalChart = ({ data, label, color }: { data: any[], label: string, color: string }) => (
    <ResponsiveContainer width="100%" height={80}>
        <BarChart data={data} layout="vertical">
            <XAxis type="number" hide />
            <YAxis type="category" dataKey="name" hide />
            <RechartsTooltip cursor={{ fill: 'transparent' }} content={({ active, payload }) => {
                if (active && payload && payload.length) {
                    return <div className="bg-background/80 p-2 border rounded-lg shadow-lg">
                        <p className="text-sm">{`${payload[0].payload.name}: ${payload[0].value[0]} - ${payload[0].value[1]}`}</p>
                    </div>
                }
                return null;
            }}/>
            <Bar dataKey="range" background={{ fill: 'hsl(var(--secondary))' }} radius={4}>
                 {data.map((entry, index) => (
                    <cell key={`cell-${index}`} fill={color} />
                ))}
            </Bar>
        </BarChart>
    </ResponsiveContainer>
);

export default function TaxonomyPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(speciesData[0]);

  const filteredSpecies = speciesData.filter(s => 
    s.commonName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.scientificName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const tempChartData = selectedSpecies ? [{ name: 'Temp', range: selectedSpecies.preferredTempRangeC }] : [];
  const salinityChartData = selectedSpecies ? [{ name: 'Salinity', range: selectedSpecies.preferredSalinityPSU }] : [];

  return (
    <DashboardShell>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
        {/* Master List */}
        <div className="lg:col-span-4">
            <Card className="h-full flex flex-col">
                <CardHeader>
                    <CardTitle>Species Database</CardTitle>
                    <CardDescription>Select a species to view its detailed dossier.</CardDescription>
                    <div className="relative pt-2">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Search species..." 
                            className="pl-9"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </CardHeader>
                <CardContent className="flex-grow overflow-auto p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Common Name</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredSpecies.map((species) => (
                                <TableRow 
                                    key={species.speciesId} 
                                    onClick={() => setSelectedSpecies(species)}
                                    className={`cursor-pointer ${selectedSpecies?.speciesId === species.speciesId ? 'bg-primary/10' : ''}`}
                                >
                                    <TableCell>
                                        <div className="font-medium">{species.commonName}</div>
                                        <div className="text-xs text-muted-foreground">{species.scientificName}</div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={getIucnStatusVariant(species.iucnStatus)}>
                                            {species.iucnStatus}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>

        {/* Detail View */}
        <div className="lg:col-span-8">
            {selectedSpecies ? (
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                             <div className="relative w-24 h-24 rounded-lg overflow-hidden border-2 border-primary/20">
                                <Image 
                                    src={`https://picsum.photos/seed/${selectedSpecies.scientificName.replace(' ', '')}/200/200`}
                                    alt={selectedSpecies.commonName}
                                    layout="fill"
                                    objectFit="cover"
                                    data-ai-hint={`${selectedSpecies.commonName} fish`}
                                />
                            </div>
                            <div>
                                <CardTitle className="text-3xl">{selectedSpecies.commonName}</CardTitle>
                                <CardDescription className="text-lg italic">{selectedSpecies.scientificName}</CardDescription>
                                <Badge variant={getIucnStatusVariant(selectedSpecies.iucnStatus)} className="mt-2 text-base">
                                    {selectedSpecies.iucnStatus}
                                </Badge>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <KpiCard title="Avg Size" value={`${selectedSpecies.avgSizeKg} kg`} change="" changeType="increase" />
                            <KpiCard title="Max Size" value={`${selectedSpecies.maxSizeKg} kg`} change="" changeType="increase" />
                            <KpiCard title="Min Depth" value={`${selectedSpecies.habitatDepthM[0]} m`} change="" changeType="decrease" />
                            <KpiCard title="Max Depth" value={`${selectedSpecies.habitatDepthM[1]} m`} change="" changeType="decrease" />
                        </div>
                        
                        <div className="space-y-4">
                            <div>
                                <h4 className="font-semibold mb-2">Environmental Tolerance</h4>
                                <div className="space-y-3">
                                    <div>
                                        <label className="text-sm font-medium text-muted-foreground">Temperature ({selectedSpecies.preferredTempRangeC[0]}°C - {selectedSpecies.preferredTempRangeC[1]}°C)</label>
                                        <EnvironmentalChart data={tempChartData} label="Temperature" color="hsl(var(--chart-1))" />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-muted-foreground">Salinity ({selectedSpecies.preferredSalinityPSU[0]} - {selectedSpecies.preferredSalinityPSU[1]} PSU)</label>
                                        <EnvironmentalChart data={salinityChartData} label="Salinity" color="hsl(var(--chart-2))" />
                                    </div>
                                </div>
                            </div>
                        </div>
                         <div>
                            <h4 className="font-semibold mb-2">DNA Sequence Snippet</h4>
                            <div className="p-3 bg-secondary/50 rounded-md font-mono text-xs break-all h-24 overflow-y-auto">
                                {selectedSpecies.dnaSequence}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">Source: {selectedSpecies.dnaSource}</p>
                        </div>
                    </CardContent>
                </Card>
            ) : (
                <div className="flex items-center justify-center h-full rounded-lg border-2 border-dashed">
                    <p className="text-muted-foreground">Select a species to view its details</p>
                </div>
            )}
        </div>
      </div>
    </DashboardShell>
  );
}

