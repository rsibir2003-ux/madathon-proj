
'use client';

import { useState, useEffect } from 'react';
import { DashboardShell } from '@/components/dashboard-shell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { type Species } from '@/lib/species-data';
import { Input } from '@/components/ui/input';
import { Search, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { KpiCard } from '@/components/kpi-card';
import { ToleranceBar } from '@/components/taxonomy/tolerance-bar';
import { DnaViewer } from '@/components/taxonomy/dna-viewer';
import { useToast } from '@/hooks/use-toast';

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

export default function TaxonomyPage() {
  const [speciesData, setSpeciesData] = useState<Species[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchTaxonomyData() {
      try {
        const response = await fetch('/data/taxonomy.json');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setSpeciesData(data);
        if (data.length > 0) {
          setSelectedSpecies(data[0]);
        }
      } catch (error) {
        console.error("Failed to fetch taxonomy data:", error);
        toast({
            title: "Failed to load data",
            description: "Could not load taxonomy data. Please try again later.",
            variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    }

    fetchTaxonomyData();
  }, [toast]);


  const filteredSpecies = speciesData.filter(s => 
    s.commonName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.scientificName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
      return (
        <DashboardShell>
            <div className="flex items-center justify-center h-full">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="ml-4 text-lg text-muted-foreground">Connecting to Taxonomic Database...</p>
            </div>
        </DashboardShell>
      )
  }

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
                                    src={selectedSpecies.imageUrl || `https://picsum.photos/seed/${selectedSpecies.scientificName.replace(/ /g, '')}/200/200`}
                                    alt={selectedSpecies.commonName}
                                    width={200}
                                    height={200}
                                    className="object-cover w-full h-full"
                                    data-ai-hint={`${selectedSpecies.commonName.toLowerCase()} fish`}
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
                           <KpiCard title="Avg Size" value={`${selectedSpecies.avgSizeKg} kg`} change="" changeType="neutral" />
                           <KpiCard title="Max Size" value={`${selectedSpecies.maxSizeKg} kg`} change="" changeType="neutral" />
                           <KpiCard title="Min Depth" value={`${selectedSpecies.habitatDepthM[0]} m`} change="" changeType="neutral" />
                           <KpiCard title="Max Depth" value={`${selectedSpecies.habitatDepthM[1]} m`} change="" changeType="neutral" />
                        </div>
                        
                        <div className="space-y-4">
                             <div>
                                <h4 className="font-semibold mb-2">Environmental Tolerance</h4>
                                <div className="space-y-3">
                                    <ToleranceBar 
                                        label="Temperature"
                                        unit="°C"
                                        range={selectedSpecies.preferredTempRangeC}
                                        color="hsl(var(--chart-1))"
                                        domain={[0, 40]}
                                    />
                                    <ToleranceBar 
                                        label="Salinity"
                                        unit="PSU"
                                        range={selectedSpecies.preferredSalinityPSU}
                                        color="hsl(var(--chart-2))"
                                        domain={[20, 45]}
                                    />
                                </div>
                            </div>
                        </div>
                         <div>
                            <h4 className="font-semibold mb-2">DNA Sequence Snippet</h4>
                            <DnaViewer sequence={selectedSpecies.dnaSequence} source={selectedSpecies.dnaSource} />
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
