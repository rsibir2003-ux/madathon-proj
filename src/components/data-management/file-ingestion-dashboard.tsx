'use client';

import React, { useState, useCallback, useEffect, useRef } from 'react';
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
import * as XLSX from 'xlsx';
import Papa from 'papaparse';

type DataRow = { [key: string]: string | number };
type IngestionStatus = 'Pending' | 'Processing' | 'Completed' | 'Failed';
type FileIngestion = {
  id: number;
  name: string;
  size: string;
  status: IngestionStatus;
  timestamp: Date;
  progress: number;
  message?: string;
  recordsCount: number;
};

const FileIngestionDashboard: React.FC = () => {
  const [masterData, setMasterData] = useState<DataRow[]>([]);
  const [masterHeaders, setMasterHeaders] = useState<string[]>([]);
  const [ingestions, setIngestions] = useState<FileIngestion[]>([]);
  const [filesToProcess, setFilesToProcess] = useState<File[]>([]);
  const { toast } = useToast();

  const handleNewData = useCallback((newData: DataRow[]) => {
    if (newData.length > 0) {
      setMasterData(currentMasterData => {
        const currentHeaders = masterHeaders;
        const newHeaders = newData.length > 0 ? Object.keys(newData[0]) : [];
        const combinedHeaders = Array.from(new Set([...currentHeaders, ...newHeaders]));
        
        // Update masterHeaders state if it has changed
        if (combinedHeaders.length > masterHeaders.length) {
          setMasterHeaders(combinedHeaders);
        }

        const standardizeRow = (row: DataRow, headers: string[]): DataRow => {
            const newRow: DataRow = {};
            for (const header of headers) {
                newRow[header] = row[header] ?? '';
            }
            return newRow;
        }

        const updatedOldData = currentMasterData.map(row => standardizeRow(row, combinedHeaders));
        const standardizedNewData = newData.map(row => standardizeRow(row, combinedHeaders));

        return [...updatedOldData, ...standardizedNewData];
      });
    }
  }, [masterHeaders]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFilesToProcess(currentQueue => [...currentQueue, ...acceptedFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive, open: openFileDialog } = useDropzone({
    onDrop,
    noClick: true,
    noKeyboard: true,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
    }
  });

  const parseAndProcessFile = useCallback(async (file: File) => {
    const ingestionId = Date.now();
    const newIngestion: FileIngestion = {
      id: ingestionId,
      name: file.name,
      size: `${(file.size / 1024).toFixed(1)} KB`,
      status: 'Processing',
      timestamp: new Date(),
      progress: 25,
      recordsCount: 0,
    };
    setIngestions(prev => [newIngestion, ...prev]);

    try {
        const newData = await new Promise<DataRow[]>((resolve, reject) => {
            if (file.name.endsWith('.csv')) {
                 Papa.parse(file, {
                    header: true,
                    skipEmptyLines: true,
                    complete: (results) => {
                        if (results.errors.length) {
                            console.warn("CSV Parsing Errors:", results.errors);
                        }
                        resolve(results.data as DataRow[]);
                    },
                    error: (error: any) => reject(new Error(`Failed to parse CSV: ${error.message}`)),
                });
            } else if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
                 const reader = new FileReader();
                 reader.onload = (event) => {
                    try {
                        const content = event.target?.result;
                        const workbook = XLSX.read(content, { type: 'binary' });
                        const sheetName = workbook.SheetNames[0];
                        const sheet = workbook.Sheets[sheetName];
                        const data = XLSX.utils.sheet_to_json<DataRow>(sheet);
                        resolve(data);
                    } catch (error) {
                       reject(error);
                    }
                 };
                 reader.onerror = (error) => reject(error);
                 reader.readAsBinaryString(file);
            } else {
                 reject(new Error(`Unsupported file type: ${file.type}`));
            }
        });

      setIngestions(prev => prev.map(ing => ing.id === ingestionId ? { ...ing, progress: 75 } : ing));

      if (newData.length > 0) {
        handleNewData(newData);
        const successMessage = `Successfully processed and merged ${newData.length} records.`;
        setIngestions(prev => prev.map(ing => ing.id === ingestionId ? { ...ing, status: 'Completed', progress: 100, message: successMessage, recordsCount: newData.length } : ing));
        toast({
          title: "Ingestion Successful",
          description: successMessage,
        });
      } else {
        throw new Error('No data rows found in the file.');
      }
    } catch (error: any) {
      const errorMessage = error.message || 'File ingestion failed.';
      setIngestions(prev => prev.map(ing => ing.id === ingestionId ? { ...ing, status: 'Failed', progress: 100, message: errorMessage } : ing));
      toast({
        title: "Ingestion Failed",
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setFilesToProcess(currentQueue => currentQueue.slice(1));
    }
  }, [handleNewData, toast]);

  useEffect(() => {
    if (filesToProcess.length > 0) {
      parseAndProcessFile(filesToProcess[0]);
    }
  }, [filesToProcess, parseAndProcessFile]);


  const downloadData = () => {
    if (masterData.length === 0) {
      toast({
        title: "No Data to Download",
        description: "Please upload some files first.",
        variant: "destructive"
      });
      return;
    }
    const csv = Papa.unparse(masterData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'merged_data.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusIcon = (status: IngestionStatus) => {
    switch (status) {
      case 'Processing':
        return <Icons.processing className="h-4 w-4 text-blue-400 animate-spin" />;
      case 'Completed':
        return <Icons.fileCheck className="h-4 w-4 text-green-500" />;
      case 'Failed':
        return <Icons.fileX className="h-4 w-4 text-red-500" />;
      default:
        return <Icons.fileCheck className="h-4 w-4 text-muted-foreground" />;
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
          <Button variant="outline" className="mt-4" onClick={openFileDialog}>
            Browse Files
          </Button>
          <p className="text-xs text-muted-foreground mt-2">Supported formats: CSV, XLSX, XLS</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Ingestions</CardTitle>
          <CardDescription>Track the status and progress of your uploaded data files.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Status</TableHead>
                <TableHead>File Name</TableHead>
                <TableHead>Records</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <AnimatePresence>
                {ingestions.slice(0, 5).map((ing) => (
                  <motion.tr key={ing.id} layout initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="relative">
                    <TableCell>{getStatusIcon(ing.status)}</TableCell>
                    <TableCell className="font-medium">{ing.name}</TableCell>
                    <TableCell>{ing.recordsCount > 0 && ing.recordsCount}</TableCell>
                    <TableCell className="text-muted-foreground">{ing.size}</TableCell>
                    <TableCell className="text-muted-foreground">{ing.timestamp.toLocaleTimeString()}</TableCell>
                    {(ing.status === 'Processing') && (
                      <Progress value={ing.progress} className="absolute bottom-0 left-0 right-0 h-0.5" indicatorClassName="bg-blue-400" />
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
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Master Data Preview</CardTitle>
            <CardDescription>A live preview of all merged data from your uploaded files. Total Records: {masterData.length}</CardDescription>
          </div>
          <Button onClick={downloadData} disabled={masterData.length === 0}>
            <Download className="mr-2 h-4 w-4" />
            Download Merged Data
          </Button>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px] w-full border rounded-md">
            <Table>
              <TableHeader className="sticky top-0 bg-background/95 backdrop-blur-sm z-10">
                <TableRow>
                  {masterHeaders.map(header => <TableHead key={header}>{header}</TableHead>)}
                </TableRow>
              </TableHeader>
              <TableBody>
                {masterData.slice(0, 100).map((row, rowIndex) => (
                  <TableRow key={rowIndex}>
                    {masterHeaders.map(header => <TableCell key={`${rowIndex}-${header}`}>{String(row[header] ?? '')}</TableCell>)}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
             {masterData.length === 0 && (
                <div className="text-center py-10 text-muted-foreground text-sm">
                    Awaiting data from file ingestion...
                </div>
            )}
             {masterData.length > 100 && (
                <div className="text-center py-4 text-muted-foreground text-sm font-semibold">
                    Showing first 100 of {masterData.length} records.
                </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>

    </div>
  );
};

export default FileIngestionDashboard;