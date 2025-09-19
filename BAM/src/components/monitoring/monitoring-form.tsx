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
import { handleRealTimeDecision } from '@/app/actions';
import type { SupportRealTimeDecisionsOutput } from '@/ai/flows/support-real-time-decisions';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Loader2, Lightbulb } from 'lucide-react';
import { Separator } from '../ui/separator';

const formSchema = z.object({
  eventDescription: z.string().min(10, 'Please describe the event.'),
  oceanographicData: z.string().optional(),
  fisheriesData: z.string().optional(),
});

export function MonitoringForm() {
  const [result, setResult] = useState<SupportRealTimeDecisionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      eventDescription: 'Unusually large fishing fleet detected in protected zone. Possible illegal fishing activity.',
      oceanographicData: 'Sea surface temperature is 28°C, currents are weak.',
      fisheriesData: 'Vessel tracking shows 20 trawlers. No transponders active.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await handleRealTimeDecision(values);
      setResult(response);
    } catch (error) {
      console.error('Decision support failed:', error);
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
            name="eventDescription"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Live Event Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., Unusually large fishing fleet detected in protected zone. Possible illegal fishing activity."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="oceanographicData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Oceanographic Data (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Sea surface temperature is 28°C, currents are weak." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="fisheriesData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Fisheries Data (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Vessel tracking shows 20 trawlers. No transponders active." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Get Recommendation
          </Button>
        </form>
      </Form>

      {result && (
        <Card className="mt-6 bg-accent/20 border-accent">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="text-accent" />
              AI Recommendation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="font-semibold text-lg">{result.recommendation}</p>
            <Separator />
            <div>
              <h3 className="font-semibold mb-2">Rationale</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.rationale}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
