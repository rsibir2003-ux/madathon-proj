'use client';

import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { motion, AnimatePresence } from 'framer-motion';
import { Icons } from '@/components/icons';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '../ui/scroll-area';
import { Download } from 'lucide-react';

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
type DataRow = Record<string, any>;

// A basic client-side CSV parser
function parseCSV(csv: string): DataRow[] {
  const lines = csv.trim().split('\n');
  if (lines.length < 2) return [];
  // Handle potential carriage returns in headers
  const headers = lines[0].split(',').map(h => h.trim().replace(/\r$/, ''));
  const records = lines.slice(1).map(line => {
    const values = line.split(',').map(v => v.trim().replace(/\r$/, ''));
    return headers.reduce((obj, header, index) => {
      const value = values[index];
      // Try to convert to number if it's a valid number string
      (obj as any)[header] = !isNaN(Number(value)) && value !== '' ? Number(value) : value;
      return obj;
    }, {} as DataRow);
  });
  return records;
}

export function FileIngestionDashboard() {
  const [ingestions, setIngestions] = useState<FileIngestion[]>([]);
  const [masterData, setMasterData] = useState<DataRow[]>([]);
  const [masterHeaders, setMasterHeaders] = useState<string[]>([]);
  const { toast } = useToast();

  const handleNewData = (newData: DataRow[], fileName: string) => {
    setMasterData(currentMasterData => {
        const currentHeaders = masterHeaders;
        const newHeaders = newData.length > 0 ? Object.keys(newData[0]) : [];
        const allHeaders = Array.from(new Set([...currentHeaders, ...newHeaders]));

        setMasterHeaders(allHeaders);

        // Standardize existing data against all headers
        const standardizedOldData = currentMasterData.map(row => {
            const newRow: DataRow = {};
            allHeaders.forEach(header => {
                newRow[header] = row[header] ?? '';
            });
            return newRow;
        });

        // Standardize new data against all headers
        const standardizedNewData = newData.map(row => {
            const newRow: DataRow = {};
            allHeaders.forEach(header => {
                newRow[header] = row[header] ?? '';
            });
            return newRow;
        });
        
        const mergedData = [...standardizedOldData, ...standardizedNewData];

        toast({
          title: "File Merged Successfully",
          description: `Added ${newData.length} records from ${fileName}. Total records are now ${mergedData.length}.`,
        });

        return mergedData;
    });
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    acceptedFiles.forEach((file) => {
      const ingestionId = Date.now();
      const newIngestion: FileIngestion = {
        id: ingestionId,
        name: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        status: 'Processing',
        timestamp: new Date(),
        progress: 0,
      };
      setIngestions(prev => [newIngestion, ...prev]);

      const updateProgress = (progress: number, status?: IngestionStatus, message?: string) => {
          setIngestions(prev => prev.map(ing => 
              ing.id === ingestionId 
              ? { ...ing, progress, ...(status && {status}), ...(message && {message}) } 
              : ing
          ));
      };
      
      updateProgress(25);

      const reader = new FileReader();
      reader.onload = (event) => {
        const fileContent = event.target?.result as string;
        updateProgress(50);
        
        try {
          const newData = parseCSV(fileContent);
          if (newData.length === 0) {
            throw new Error('No valid data records found in the file.');
          }
          updateProgress(75);
          handleNewData(newData, file.name);
          updateProgress(100, 'Completed', `Merged ${newData.length} new records.`);
        } catch (error: any) {
          const errorMessage = error.message || 'File processing failed.';
          updateProgress(100, 'Failed', errorMessage);
          toast({
            title: "Processing Failed",
            description: errorMessage,
            variant: 'destructive',
          });
        }
      };

      reader.onerror = () => {
        const errorMessage = "Failed to read the file.";
        updateProgress(100, 'Failed', errorMessage);
        toast({
          title: "Read Error",
          description: errorMessage,
          variant: 'destructive',
        });
      };
      reader.readAsText(file);
    });
  }, [toast, masterHeaders]); 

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

  const downloadCSV = () => {
    if (masterData.length === 0) return;

    const csvRows = [
      masterHeaders.join(','), // header row
      ...masterData.map(row => 
        masterHeaders.map(header => {
          let value = row[header];
          if (value === null || value === undefined) {
              value = '';
          }
          // Handle values that might contain commas
          if (typeof value === 'string' && value.includes(',')) {
            return `"${value.replace(/"/g, '""')}"`; // Escape double quotes
          }
          return value;
        }).join(',')
      )
    ];

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'master_data.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "Download Started",
      description: "Your merged master data file is being downloaded.",
    });
  };


  return (
    <div className="grid gap-6">
      <Card {...getRootProps()} className={`border-2 border-dashed transition-colors ${isDragActive ? 'border-primary bg-primary/10' : 'border-border/30 bg-card'}`}>
        <CardContent className="p-6 text-center flex flex-col items-center justify-center min-h-[200px]">
          <input {...getInputProps()} />
          <Icons.uploadCloud className="w-12 h-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold">Drag & drop CSV files here</h3>
          <p className="text-muted-foreground text-sm">or</p>
          <Button variant="outline" className="mt-4" onClick={(e) => { e.stopPropagation(); (document.querySelector('input[type="file"]') as HTMLInputElement)?.click() }}>
            Browse Files
          </Button>
          <p className="text-xs text-muted-foreground mt-2">Files will be merged locally. Supported formats: CSV</p>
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
                            <React.Fragment key={ing.id}>
                             <motion.tr layout initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                                <TableCell>{getStatusIcon(ing.status)}</TableCell>
                                <TableCell className="font-medium">{ing.name}</TableCell>
                                <TableCell className="text-muted-foreground">{ing.size}</TableCell>
                                <TableCell className="text-muted-foreground">{ing.timestamp.toLocaleTimeString()}</TableCell>
                            </motion.tr>
                             {ing.status === 'Processing' && (
                                <motion.tr layout>
                                    <TableCell colSpan={4} className="p-0">
                                        <Progress value={ing.progress} className="h-0.5" indicatorClassName="bg-blue-400"/>
                                    </TableCell>
                                </motion.tr>
                            )}
                            </React.Fragment>
                        ))}
                         </AnimatePresence>
                    </TableBody>
                </Table>
                 {ingestions.length === 0 && (
                    <div className="text-center py-10 text-muted-foreground text-sm">
                        Upload a file to begin the merge process.
                    </div>
                 )}
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Master Data Preview</CardTitle>
                    <CardDescription>A live preview of the merged master dataset ({masterData.length} records).</CardDescription>
                </div>
                <Button onClick={downloadCSV} disabled={masterData.length === 0} variant="outline" size="sm">
                   <Download className="mr-2 h-4 w-4" />
                   Download Merged CSV
                </Button>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-72">
                <Table>
                    <TableHeader>
                        <TableRow>
                            {masterHeaders.map(header => <TableHead key={header}>{header}</TableHead>)}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <AnimatePresence>
                        {masterData.slice(0, 100).map((row, index) => (
                             <motion.tr key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                                {masterHeaders.map(header => (
                                    <TableCell key={header} className="text-xs whitespace-nowrap">
                                        {String(row[header])}
                                    </TableCell>
                                ))}
                            </motion.tr>
                        ))}
                        </AnimatePresence>
                    </TableBody>
                </Table>
              </ScrollArea>
                 {masterData.length === 0 && (
                    <div className="text-center py-10 text-muted-foreground text-sm">
                        Awaiting data...
                    </div>
                 )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
