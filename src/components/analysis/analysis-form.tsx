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
import { handleAnalysis } from '@/app/actions';
import type { EnableCrossDisciplinaryAnalysisOutput } from '@/ai/flows/enable-cross-disciplinary-analysis';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Loader2, Zap, BrainCircuit, Droplets, CheckCircle, AlertTriangle } from 'lucide-react';
import { Separator } from '../ui/separator';
import { Progress } from '../ui/progress';

const formSchema = z.object({
  oceanParameters: z.string().min(10, 'Please describe the ocean parameters.'),
  biodiversityData: z.string().min(10, 'Please describe the biodiversity data.'),
  fishDistributionData: z.string().min(10, 'Please describe the fish distribution data.'),
  ecosystemHealthData: z.string().min(10, 'Please describe the ecosystem health data.'),
});

export function AnalysisForm() {
  const [result, setResult] = useState<EnableCrossDisciplinaryAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      oceanParameters: 'Over the last 60 days in the Arabian Sea, sea surface temperature shows a warming trend of +1.5°C. Salinity has remained stable at 35 PSU, while dissolved oxygen levels have decreased by 8% in coastal zones below 50m depth.',
      biodiversityData: 'A significant increase in Noctiluca scintillans blooms has been observed, covering approximately 250 square kilometers. Concurrent satellite data indicates a 30% increase in chlorophyll-a concentration in the same region. Zooplankton density has declined by 15%.',
      fishDistributionData: 'Indian Oil Sardine (Sardinella longiceps) populations have shown a northward shift of approximately 75km along the coastline. Sightings of juvenile Yellowfin Tuna have increased in the northern sector, suggesting a potential shift in spawning grounds.',
      ecosystemHealthData: 'Minor coral bleaching events (affecting ~5% of colonies) were recorded at two reef sites. Water turbidity has increased by 12% near river mouths following recent monsoon activity. eDNA analysis shows a slight increase in invasive ascidian species.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await handleAnalysis(values);
      setResult(response);
    } catch (error) {
      console.error('Analysis failed:', error);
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
              name="oceanParameters"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ocean Parameters</FormLabel>
                  <FormControl>
                    <Textarea className='h-36' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="biodiversityData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Biodiversity Data</FormLabel>
                  <FormControl>
                    <Textarea className='h-36' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="fishDistributionData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fish Distribution Data</FormLabel>
                  <FormControl>
                    <Textarea className='h-36' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="ecosystemHealthData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ecosystem Health Data</FormLabel>
                  <FormControl>
                    <Textarea className='h-36' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" disabled={isLoading} size="lg">
            {isLoading ? (
                <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Analyzing...
                </>
            ) : (
                <>
                    <BrainCircuit className="mr-2 h-5 w-5" />
                    Run AI Correlation Analysis
                </>
            )}
          </Button>
        </form>
      </Form>

      {isLoading && (
        <div className="text-center p-8">
            <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
            <p className="mt-4 text-muted-foreground">AI is processing complex correlations...</p>
        </div>
      )}

      {result && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>AI Analysis Report</CardTitle>
            <CardDescription>Generated based on the provided datasets.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
                <div className="md:col-span-2 space-y-4">
                    <div className="p-4 rounded-lg bg-secondary/50">
                        <h3 className="font-semibold flex items-center gap-2 mb-2"><Zap className="text-yellow-400 w-5 h-5"/>Key Correlations Found</h3>
                        <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.keyCorrelations}</p>
                    </div>
                     <div className="p-4 rounded-lg bg-secondary/50">
                        <h3 className="font-semibold flex items-center gap-2 mb-2"><Droplets className="text-blue-400 w-5 h-5"/>Potential Drivers</h3>
                        <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.potentialDrivers}</p>
                    </div>
                </div>
                <div className='space-y-4'>
                    <div className="p-4 rounded-lg bg-secondary/50">
                        <h3 className="font-semibold flex items-center gap-2 mb-3">Confidence Score</h3>
                        <div className="flex items-center gap-3">
                            <Progress value={result.confidenceScore} className="w-full" indicatorClassName={result.confidenceScore > 70 ? 'bg-green-500' : 'bg-yellow-500'}/>
                            <span className="font-bold text-lg">{result.confidenceScore}%</span>
                        </div>
                    </div>
                     <div className="p-4 rounded-lg bg-secondary/50">
                        <h3 className="font-semibold flex items-center gap-2 mb-2">
                            { result.projectedImpact.toLowerCase().includes('negative') || result.projectedImpact.toLowerCase().includes('threat') ? 
                                <AlertTriangle className="text-red-500 w-5 h-5"/> : 
                                <CheckCircle className="text-green-500 w-5 h-5"/>
                            }
                            Projected Ecosystem Impact
                        </h3>
                        <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.projectedImpact}</p>
                    </div>
                </div>
            </div>
            
          </CardContent>
        </Card>
      )}
    </div>
  );
}
