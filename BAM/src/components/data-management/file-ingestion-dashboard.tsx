'use client';

import { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { motion, AnimatePresence } from 'framer-motion';
import { Icons } from '@/components/icons';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';

type IngestionStatus = 'Processing' | 'Completed' | 'Failed';
type FileIngestion = {
  id: number;
  name: string;
  size: string;
  status: IngestionStatus;
  timestamp: Date;
  progress: number;
  message?: string;
};

export function FileIngestionDashboard() {
  const [ingestions, setIngestions] = useState<FileIngestion[]>([]);
  const [liveData, setLiveData] = useState<any[]>([]);
  const { toast } = useToast();

  const handleIngestion = (file: File) => {
    const reader = new FileReader();
    const ingestionId = Date.now();
    const newIngestion: FileIngestion = {
      id: ingestionId,
      name: file.name,
      size: `${(file.size / 1024).toFixed(1)} KB`,
      status: 'Processing',
      timestamp: new Date(),
      progress: 0,
    };
    
    setIngestions(prev => [newIngestion, ...prev]);

    // Simulate initial progress
    setTimeout(() => {
        setIngestions(prev => prev.map(ing => ing.id === ingestionId ? { ...ing, progress: 25 } : ing));
    }, 200);

    reader.onload = async (event) => {
      const fileContent = event.target?.result as string;

      setIngestions(prev => prev.map(ing => ing.id === ingestionId ? { ...ing, progress: 50 } : ing));

      try {
        const response = await fetch('/api/ingest', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fileContent }),
        });

        setIngestions(prev => prev.map(ing => ing.id === ingestionId ? { ...ing, progress: 75 } : ing));

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'An unknown error occurred.');
        }

        setIngestions(prev => prev.map(ing => ing.id === ingestionId ? { ...ing, status: 'Completed', progress: 100, message: result.message } : ing));
        toast({
          title: "Ingestion Successful",
          description: result.message,
          variant: 'default',
        });
        
        // Add new live data records
        if (result.records && Array.isArray(result.records)) {
             setLiveData(prev => [...result.records.reverse(), ...prev].slice(0, 5));
        }

      } catch (error: any) {
        const errorMessage = error.message || 'File ingestion failed.';
        setIngestions(prev => prev.map(ing => ing.id === ingestionId ? { ...ing, status: 'Failed', progress: 100, message: errorMessage } : ing));
        toast({
          title: "Ingestion Failed",
          description: errorMessage,
          variant: 'destructive',
        });
      }
    };
    
    reader.onerror = () => {
        const errorMessage = "Failed to read the file.";
        setIngestions(prev => prev.map(ing => ing.id === ingestionId ? { ...ing, status: 'Failed', message: errorMessage } : ing));
         toast({
          title: "Read Error",
          description: errorMessage,
          variant: 'destructive',
        });
    };

    reader.readAsText(file);
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    acceptedFiles.forEach(handleIngestion);
  }, []);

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

  return (
    <div className="grid gap-6">
      <Card {...getRootProps()} className={`border-2 border-dashed transition-colors ${isDragActive ? 'border-primary bg-primary/10' : 'border-border/30 bg-card'}`}>
        <CardContent className="p-6 text-center flex flex-col items-center justify-center min-h-[200px]">
          <input {...getInputProps()} />
          <Icons.uploadCloud className="w-12 h-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold">Drag & drop files here</h3>
          <p className="text-muted-foreground text-sm">or</p>
          <Button variant="outline" className="mt-4" onClick={(e) => { e.stopPropagation(); (document.querySelector('input[type="file"]') as HTMLInputElement)?.click() }}>
            Browse Files
          </Button>
          <p className="text-xs text-muted-foreground mt-2">Supported formats: CSV</p>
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
                                {(ing.status === 'Processing') && (
                                    <Progress value={ing.progress} className="absolute bottom-0 left-0 right-0 h-0.5" indicatorClassName="bg-blue-400"/>
                                )}
                            </motion.tr>
                        ))}
                         </AnimatePresence>
                    </TableBody>
                </Table>
                 {ingestions.length === 0 && (
                    <div className="text-center py-10 text-muted-foreground text-sm">
                        Upload a file to begin ingestion.
                    </div>
                 )}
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
                            <TableHead>Species</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead>Temp (°C)</TableHead>
                            <TableHead>Salinity</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <AnimatePresence>
                        {liveData.map((row, index) => (
                             <motion.tr key={`${row.id}-${index}`} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                                <TableCell className="font-medium">{row.species || row.scientificName || 'N/A'}</TableCell>
                                <TableCell>{row.location || 'N/A'}</TableCell>
                                <TableCell>{row.temperature_c ?? 'N/A'}</TableCell>
                                <TableCell>{row.salinity_psu ?? 'N/A'}</TableCell>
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
