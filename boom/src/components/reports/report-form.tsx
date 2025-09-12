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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { handleReportGeneration } from '@/app/actions';
import type { GenerateOceanographicReportOutput } from '@/ai/flows/generate-oceanographic-reports';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Loader2 } from 'lucide-react';
import { Separator } from '../ui/separator';

const formSchema = z.object({
  reportType: z.string({ required_error: 'Please select a report type.' }),
  timePeriod: z.string({ required_error: 'Please select a time period.' }),
  additionalContext: z.string().optional(),
});

export function ReportForm() {
  const [result, setResult] = useState<GenerateOceanographicReportOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      additionalContext: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await handleReportGeneration(values);
      setResult(response);
    } catch (error) {
      console.error('Report generation failed:', error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="reportType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Report Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a report type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="oceanographic trends">Oceanographic Trends</SelectItem>
                      <SelectItem value="ecosystem health">Ecosystem Health</SelectItem>
                      <SelectItem value="species distribution">Species Distribution</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="timePeriod"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Time Period</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a time period" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annually">Annually</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="additionalContext"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Additional Context</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., Focus on the impact of the recent cyclone in the Bay of Bengal." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Generate Report
          </Button>
        </form>
      </Form>

      {result && (
        <Card className="mt-6 bg-secondary">
          <CardHeader>
            <CardTitle>{result.reportTitle}</CardTitle>
            <CardDescription>{result.reportSummary}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Separator />
            <div>
                <h3 className="font-semibold mb-2">Report Details</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.reportDetails}</p>
            </div>
            <Separator />
            <div>
                <h3 className="font-semibold mb-2">Actionable Insights</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.actionableInsights}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
