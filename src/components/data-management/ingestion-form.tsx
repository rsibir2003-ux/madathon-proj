'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState } from 'react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { handleStandardization } from '@/app/actions';
import type { StandardizeDiverseDataSetsOutput } from '@/ai/flows/standardize-diverse-data-sets';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Loader2 } from 'lucide-react';
import { Separator } from '../ui/separator';

const formSchema = z.object({
  datasetDescription: z.string().min(10, 'Please provide a more detailed description.'),
  dataset: z.string().min(1, 'Dataset cannot be empty.'),
});

export function IngestionForm() {
  const [result, setResult] = useState<StandardizeDiverseDataSetsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      datasetDescription: '',
      dataset: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await handleStandardization(values);
      setResult(response);
    } catch (error) {
      console.error('Standardization failed:', error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="datasetDescription"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Dataset Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., CSV data of ocean temperature readings from ARGO floats in the Indian Ocean for Q1 2023."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="dataset"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Raw Dataset (CSV, TSV, GeoParquet, etc.)</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Paste your raw data here (e.g., CSV, JSON, or unstructured text)."
                    className="min-h-[150px] font-mono"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Standardize Data
          </Button>
        </form>
      </Form>

      {result && (
        <Card className="mt-6 bg-secondary">
          <CardHeader>
            <CardTitle>Standardization Result</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Standardized Dataset</h3>
              <pre className="p-4 bg-background rounded-md text-sm overflow-x-auto">
                <code>{result.standardizedDataset}</code>
              </pre>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold mb-2">Standardization Report</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.standardizationReport}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
