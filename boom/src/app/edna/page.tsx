
'use client';
import { useState } from 'react';
import { DashboardShell } from '@/components/dashboard-shell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ednaData } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

export default function EdnaPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = ednaData.filter(item => 
    item.speciesDetected.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sequenceId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getConfidenceVariant = (confidence: number) => {
    if (confidence > 99) return 'success';
    if (confidence > 97) return 'default';
    if (confidence > 95) return 'warning';
    return 'destructive';
  }

  return (
    <DashboardShell>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>eDNA Sample Analysis Results</CardTitle>
              <CardDescription>
                Browse historical eDNA analysis results from lab-processed water samples.
              </CardDescription>
            </div>
            <div className="relative mt-4 md:mt-0 w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search sequences, species..." 
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sample ID</TableHead>
                <TableHead>Sequence ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Species Detected</TableHead>
                <TableHead>Assay</TableHead>
                <TableHead className="text-center">Ct Value</TableHead>
                <TableHead className="text-right">Confidence</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell className="font-mono text-xs">{item.sequenceId}</TableCell>
                  <TableCell>{item.collectionDate}</TableCell>
                  <TableCell>{item.location}</TableCell>
                  <TableCell className="font-semibold">{item.speciesDetected}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{item.assayTarget}</Badge>
                  </TableCell>
                  <TableCell className="text-center font-mono text-xs">{item.ctValue.toFixed(1)}</TableCell>
                  <TableCell className="text-right">
                     <Badge variant={getConfidenceVariant(item.confidence)}>
                      {item.confidence.toFixed(1)}%
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      </motion.div>
    </DashboardShell>
  );
}
