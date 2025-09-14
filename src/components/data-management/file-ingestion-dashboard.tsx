'use client';

import { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';
import { Icons } from '@/components/icons';
import { Progress } from '@/components/ui/progress';

type IngestionStatus = 'Processing' | 'Completed' | 'Failed';
type FileIngestion = {
  id: number;
  name: string;
  size: string;
  status: IngestionStatus;
  timestamp: Date;
  progress: number;
};

const speciesList = ["Thunnus albacares", "Gadus morhua", "Scomber scombrus", "Salmo salar", "Katsuwonus pelamis"];
const locations = ["Arabian Sea", "Bay of Bengal", "North Atlantic", "Pacific Ocean", "Indian Ocean"];

const generateNewRecord = (id: number) => ({
    id: `REC-${Date.now()}-${id}`,
    species: speciesList[Math.floor(Math.random() * speciesList.length)],
    location: locations[Math.floor(Math.random() * locations.length)],
    temperature_c: (20 + Math.random() * 10).toFixed(1),
    salinity_psu: (33 + Math.random() * 3).toFixed(1),
});

export function FileIngestionDashboard() {
  const [ingestions, setIngestions] = useState<FileIngestion[]>([]);
  const [liveData, setLiveData] = useState<any[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles: FileIngestion[] = acceptedFiles.map((file, index) => ({
      id: Date.now() + index,
      name: file.name,
      size: `${(file.size / 1024).toFixed(1)} KB`,
      status: 'Processing',
      timestamp: new Date(),
      progress: 0,
    }));
    setIngestions(prev => [...newFiles, ...prev]);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIngestions(prev =>
        prev.map(ing => {
          if (ing.status === 'Processing' && ing.progress < 100) {
            const newProgress = Math.min(100, ing.progress + Math.random() * 20);
            if (newProgress >= 100) {
              return { ...ing, progress: 100, status: Math.random() > 0.1 ? 'Completed' : 'Failed' };
            }
            return { ...ing, progress: newProgress };
          }
          return ing;
        })
      );
    }, 500);

    return () => clearInterval(interval);
  }, []);
  
  useEffect(() => {
    const completedIngestion = ingestions.find(ing => ing.status === 'Completed' && !liveData.some(d => d.sourceFile === ing.name));
    if (completedIngestion) {
         const dataInterval = setInterval(() => {
            setLiveData(prev => [generateNewRecord(prev.length), ...prev.slice(0, 4)]);
        }, 1200);

        // Add sourceFile to prevent re-triggering for the same file
        setLiveData(prev => prev.map(d => d.sourceFile ? d : {...d, sourceFile: completedIngestion.name}));

        return () => clearInterval(dataInterval);
    }
  }, [ingestions, liveData]);


  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, noClick: true });

  const getStatusIcon = (status: IngestionStatus) => {
    switch (status) {
      case 'Processing':
        return <Icons.processing className="h-4 w-4 text-blue-400 animate-spin" />;
      case 'Completed':
        return <Icons.fileCheck className="h-4 w-4 text-green-500" />;
      case 'Failed':
        return <Icons.fileX className="h-4 w-4 text-red-500" />;
    }
  };
  
  const getStatusBadge = (status: IngestionStatus): "secondary" | "success" | "destructive" => {
    switch (status) {
        case 'Processing': return 'secondary';
        case 'Completed': return 'success';
        case 'Failed': return 'destructive';
    }
  }

  return (
    <div className="grid gap-6">
      <Card {...getRootProps()} className={`border-2 border-dashed transition-colors ${isDragActive ? 'border-primary bg-primary/10' : 'border-border/30 bg-card'}`}>
        <CardContent className="p-6 text-center flex flex-col items-center justify-center min-h-[200px]">
          <input {...getInputProps()} />
          <Icons.uploadCloud className="w-12 h-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold">Drag & drop files here</h3>
          <p className="text-muted-foreground text-sm">or</p>
          <Button variant="outline" className="mt-4" onClick={(e) => { e.stopPropagation(); document.querySelector<HTMLInputElement>('input[type="file"]')?.click() }}>
            Browse Files
          </Button>
          <p className="text-xs text-muted-foreground mt-2">Supported formats: CSV, JSON, NetCDF</p>
        </CardContent>
      </Card>
      
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
            <CardHeader>
                <CardTitle>Recent Ingestions</CardTitle>
                <CardDescription>Track the status of your uploaded data files.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[50px]">Status</TableHead>
                            <TableHead>File Name</TableHead>
                            <TableHead>Size</TableHead>
                            <TableHead>Date</TableHead>
                        </TableRow>
                    </TableHeader>
                     <TableBody>
                        <AnimatePresence>
                        {ingestions.slice(0,5).map((ing) => (
                             <motion.tr key={ing.id} layout initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="relative">
                                <TableCell>{getStatusIcon(ing.status)}</TableCell>
                                <TableCell className="font-medium">{ing.name}</TableCell>
                                <TableCell className="text-muted-foreground">{ing.size}</TableCell>
                                <TableCell className="text-muted-foreground">{ing.timestamp.toLocaleTimeString()}</TableCell>
                                {ing.status === 'Processing' && (
                                    <Progress value={ing.progress} className="absolute bottom-0 left-0 right-0 h-0.5" indicatorClassName="bg-blue-400"/>
                                )}
                            </motion.tr>
                        ))}
                         </AnimatePresence>
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Live Data Feed</CardTitle>
                <CardDescription>A real-time stream of records being added to the database.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Record ID</TableHead>
                            <TableHead>Species</TableHead>
                            <TableHead>Temp (°C)</TableHead>
                            <TableHead>Salinity</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <AnimatePresence>
                        {liveData.map((row) => (
                             <motion.tr key={row.id} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                                <TableCell className="font-mono text-xs text-muted-foreground">{row.id}</TableCell>
                                <TableCell className="font-medium">{row.species}</TableCell>
                                <TableCell>{row.temperature_c}</TableCell>
                                <TableCell>{row.salinity_psu}</TableCell>
                            </motion.tr>
                        ))}
                        </AnimatePresence>
                    </TableBody>
                </Table>
                 {liveData.length === 0 && (
                    <div className="text-center py-10 text-muted-foreground text-sm">
                        Awaiting data from completed file ingestion...
                    </div>
                 )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
