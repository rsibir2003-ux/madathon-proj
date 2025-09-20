'use client';

import { useState, useCallback, useEffect, Fragment } from 'react';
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

type IngestionStatus = 'Pending' | 'Processing' | 'Completed' | 'Failed';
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


function parseCSV(csv: string): DataRow[] {
  const lines = csv.trim().split('\n');
  if (lines.length < 2) return [];

  // Robust header parsing, handling potential trailing carriage returns
  const headers = lines[0].split(',').map(h => h.trim().replace(/\r$/, ''));
  const records: DataRow[] = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line === '') continue;

    const values = [];
    let currentPos = 0;
    let inQuotes = false;
    let value = '';

    while (currentPos < line.length) {
      const char = line[currentPos];
      const nextChar = line[currentPos + 1];

      if (!inQuotes && char === ',') {
        values.push(value);
        value = '';
      } else if (char === '"') {
        if (inQuotes && nextChar === '"') {
          // It's an escaped quote
          value += '"';
          currentPos++;
        } else {
          inQuotes = !inQuotes;
        }
      } else {
        value += char;
      }
      currentPos++;
    }
    values.push(value);
    
    if (values.length === headers.length) {
        const record = headers.reduce((obj, header, index) => {
            const rawValue = values[index];
            // Try to convert to number if it's a valid number string
            const numValue = Number(rawValue);
            (obj as any)[header] = !isNaN(numValue) && rawValue.trim() !== '' ? numValue : rawValue;
            return obj;
        }, {} as DataRow);
        records.push(record);
    } else {
      console.warn(`Skipping malformed CSV line ${i+1}: expected ${headers.length} values but found ${values.length}`);
    }
  }

  return records;
}


export function FileIngestionDashboard() {
  const [ingestions, setIngestions] = useState<FileIngestion[]>([]);
  const [masterData, setMasterData] = useState<DataRow[]>([]);
  const [masterHeaders, setMasterHeaders] = useState<string[]>([]);
  const [filesToProcess, setFilesToProcess] = useState<File[]>([]);
  const { toast } = useToast();

  const handleNewData = useCallback((newData: DataRow[]) => {
    if (newData.length === 0) return;

    setMasterData(currentMasterData => {
      // 1. Get headers for the new data
      const newHeaders = Object.keys(newData[0]);
      
      // 2. Combine old and new headers, ensuring no duplicates
      const allHeaders = Array.from(new Set([...masterHeaders, ...newHeaders]));
      setMasterHeaders(allHeaders);

      // 3. Standardize existing data to conform to the new full set of headers
      const standardizedOldData = currentMasterData.map(row => {
        const newRow: DataRow = {};
        allHeaders.forEach(header => {
          newRow[header] = row[header] ?? ''; // Use empty string for missing values
        });
        return newRow;
      });

      // 4. Standardize the new data as well
      const standardizedNewData = newData.map(row => {
        const newRow: DataRow = {};
        allHeaders.forEach(header => {
          newRow[header] = row[header] ?? ''; // Use empty string for missing values
        });
        return newRow;
      });

      // 5. Combine the standardized datasets
      return [...standardizedOldData, ...standardizedNewData];
    });

  }, [masterHeaders]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFilesToProcess(prev => [...prev, ...acceptedFiles]);
    const newIngestions: FileIngestion[] = acceptedFiles.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
      status: 'Pending',
      timestamp: new Date(),
      progress: 0,
    }));
    setIngestions(prev => [...newIngestions, ...prev]);
  }, []);

  useEffect(() => {
    if (filesToProcess.length === 0) return;

    const fileToProcess = filesToProcess[0];
    const ingestion = ingestions.find(ing => ing.name === fileToProcess.name && ing.status === 'Pending');
    if (!ingestion) return;

    const ingestionId = ingestion.id;
    const updateProgress = (progress: number, status?: IngestionStatus, message?: string) => {
        setIngestions(prev => prev.map(ing => 
            ing.id === ingestionId 
            ? { ...ing, progress, ...(status && {status}), ...(message && {message}) } 
            : ing
        ));
    };

    updateProgress(25, 'Processing');
    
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

        handleNewData(newData);

        toast({
          title: "File Merged Successfully",
          description: `Added ${newData.length} records from ${fileToProcess.name}.`,
        });

        updateProgress(100, 'Completed', `Merged ${newData.length} new records.`);

      } catch (error: any) {
        const errorMessage = error.message || 'File processing failed.';
        updateProgress(100, 'Failed', errorMessage);
        toast({
          title: "Processing Failed",
          description: errorMessage,
          variant: 'destructive',
        });
      } finally {
        setFilesToProcess(prev => prev.slice(1));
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
      setFilesToProcess(prev => prev.slice(1));
    };

    reader.readAsText(fileToProcess);
  }, [filesToProcess, ingestions, handleNewData, toast]);


  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, noClick: true });

  const getStatusIcon = (status: IngestionStatus) => {
    switch (status) {
      case 'Processing': return <Icons.processing className="h-4 w-4 text-blue-400 animate-spin" />;
      case 'Completed': return <Icons.fileCheck className="h-4 w-4 text-green-500" />;
      case 'Failed': return <Icons.fileX className="h-4 w-4 text-red-500" />;
      case 'Pending': return <Icons.fileCheck className="h-4 w-4 text-gray-400" />;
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
          let valueStr = String(value);
          // If the value contains a comma, double quotes, or newline, wrap it in double quotes.
          if (valueStr.includes(',') || valueStr.includes('"') || valueStr.includes('\n')) {
            // Escape existing double quotes by doubling them up.
            valueStr = `"${valueStr.replace(/"/g, '""')}"`;
          }
          return valueStr;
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
                            <Fragment key={ing.id}>
                             <motion.tr layout initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                                <TableCell>{getStatusIcon(ing.status)}</TableCell>
                                <TableCell className="font-medium">{ing.name}</TableCell>
                                <TableCell className="text-muted-foreground">{ing.size}</TableCell>
                                <TableCell className="text-muted-foreground">{ing.timestamp.toLocaleTimeString()}</TableCell>
                            </motion.tr>
                             {(ing.status === 'Processing') && (
                                <motion.tr layout>
                                    <TableCell colSpan={4} className="p-0 !border-0">
                                        <Progress value={ing.progress} className="h-0.5" indicatorClassName="bg-blue-400"/>
                                    </TableCell>
                                </motion.tr>
                            )}
                            </Fragment>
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
                                        {String(row[header] ?? '')}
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
