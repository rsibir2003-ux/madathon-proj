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
import { Loader2, FileText, BarChart, FileCheck2, ListOrdered, Library } from 'lucide-react';
import { Separator } from '../ui/separator';

const formSchema = z.object({
  reportType: z.string({ required_error: 'Please select a report type.' }),
  timePeriod: z.string({ required_error: 'Please select a time period.' }),
  region: z.string({ required_error: 'Please select a region.' }),
  dataSourceFocus: z.string({ required_error: 'Please select a data focus.' }),
  additionalContext: z.string().optional(),
});

export function ReportForm() {
  const [result, setResult] = useState<GenerateOceanographicReportOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      additionalContext: '',
      region: 'Arabian Sea',
      reportType: 'ecosystem health',
      timePeriod: 'quarterly',
      dataSourceFocus: 'eDNA Analysis'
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
  
  const regions = ['Arabian Sea', 'Bay of Bengal', 'Laccadive Sea', 'Andaman Sea'];
  const dataFocusOptions = ['Fisheries Data', 'eDNA Analysis', 'Acoustic Sonar', 'Satellite Imagery', 'All Available Data'];

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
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
             <FormField
              control={form.control}
              name="region"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Geographic Region</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {regions.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="dataSourceFocus"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Data Source Focus</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                       {dataFocusOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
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
                <FormLabel>Additional Context or Specific Questions</FormLabel>
                <FormControl>
                  <Textarea className="min-h-24" placeholder="e.g., 'Focus on the impact of the recent cyclone in the Bay of Bengal on tuna populations' or 'Is there a correlation between rising sea temperatures and the decline of coral-dependent species?'" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} size="lg">
            {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <FileText className="mr-2 h-5 w-5" />}
            Generate Report
          </Button>
        </form>
      </Form>

      {isLoading && (
         <div className="text-center p-8">
            <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
            <p className="mt-4 text-muted-foreground">The AI is analyzing vast datasets to compile your report...</p>
        </div>
      )}

      {result && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-xl">{result.reportTitle}</CardTitle>
            <CardDescription>Generated on {new Date().toLocaleDateString()}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            
            <div className="p-4 rounded-lg bg-secondary/50 border-l-4 border-primary">
              <h3 className="font-semibold flex items-center gap-2 mb-2 text-lg"><FileText className="w-5 h-5"/>Executive Summary</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.executiveSummary}</p>
            </div>

            <Separator />
            
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-6">
                    <div>
                        <h3 className="font-semibold flex items-center gap-2 mb-3 text-lg"><FileCheck2 className="w-5 h-5 text-green-500"/>Key Findings</h3>
                        <ul className="space-y-2">
                          {result.keyFindings.map((finding, index) => (
                              <li key={index} className="flex items-start gap-3 text-sm">
                                  <span className="mt-1 w-2 h-2 rounded-full bg-primary shrink-0"/>
                                  <span>{finding}</span>
                              </li>
                          ))}
                        </ul>
                    </div>

                    <Separator />

                    <div>
                        <h3 className="font-semibold flex items-center gap-2 mb-3 text-lg"><ListOrdered className="w-5 h-5 text-blue-500"/>Recommendations</h3>
                         <ol className="space-y-2 list-inside list-decimal">
                          {result.recommendations.map((rec, index) => (
                              <li key={index} className="text-sm">
                                  {rec}
                              </li>
                          ))}
                        </ol>
                    </div>
                </div>

                <div className="p-4 rounded-lg bg-secondary/50 space-y-4">
                  <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-2 text-lg"><BarChart className="w-5 h-5 text-yellow-500"/>Data Analysis</h3>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.dataAnalysis}</p>
                  </div>
                  <Separator/>
                   <div>
                    <h3 className="font-semibold flex items-center gap-2 mb-2 text-lg"><Library className="w-5 h-5 text-purple-500"/>Referenced Datasets</h3>
                    <div className="flex flex-wrap gap-2">
                        {result.referencedDatasets.map((ds, index) => (
                            <span key={index} className="text-xs bg-secondary py-1 px-2 rounded-full">{ds}</span>
                        ))}
                    </div>
                  </div>
                </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
