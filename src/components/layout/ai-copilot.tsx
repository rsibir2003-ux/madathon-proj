'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import { handleChartExplanation } from '@/app/actions';
import { oceanHealthData } from '@/lib/data';

export function AiCopilot() {
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const explainChart = async (chartTitle: string, data: any) => {
    setIsLoading(true);
    setExplanation('');
    try {
      // We need to remove the 'month' key for the AI to understand the data better,
      // as it's a display-only field.
      const dataForAI = data.map(({ month, ...rest }: any) => rest);
      const response = await handleChartExplanation({
        chartTitle,
        chartData: JSON.stringify(dataForAI, null, 2),
      });
      setExplanation(response.explanation);
    } catch (error) {
      console.error('Failed to get explanation:', error);
      setExplanation('Sorry, I was unable to explain the chart.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full p-4 space-y-4">
        <div className='flex items-center gap-2'>
            <Wand2 className="h-6 w-6 text-primary" />
            <h2 className="text-lg font-semibold">AI Co-Pilot</h2>
        </div>

      <Card className="bg-background/50">
        <CardHeader>
          <CardTitle className="text-base">Chart Explanations</CardTitle>
          <CardDescription className="text-xs">
            Let AI analyze the visible charts and provide insights.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            size="sm"
            variant="outline"
            className="w-full"
            onClick={() => explainChart('Ocean Health Trends', oceanHealthData)}
            disabled={isLoading}
          >
            {isLoading && !explanation ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Explain Ocean Health Chart
          </Button>
          {isLoading && <div className="flex justify-center items-center p-4"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>}
          {explanation && (
            <div className="p-3 bg-primary/10 rounded-lg">
                <p className="text-sm text-primary-foreground/90 whitespace-pre-wrap">{explanation}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
