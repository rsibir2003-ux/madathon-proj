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
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Loader2 } from 'lucide-react';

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
                    <Textarea placeholder="e.g., Temperature increased by 2°C, salinity stable..." {...field} />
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
                    <Textarea placeholder="e.g., 20% increase in phytoplankton blooms..." {...field} />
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
                    <Textarea placeholder="e.g., Mackerel populations shifted 50km north..." {...field} />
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
                    <Textarea placeholder="e.g., Coral bleaching observed in 15% of reefs..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Analyze Correlations
          </Button>
        </form>
      </Form>

      {result && (
        <Card className="mt-6 bg-secondary">
          <CardHeader>
            <CardTitle>Analysis Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.analysisSummary}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
