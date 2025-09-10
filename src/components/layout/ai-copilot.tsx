'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Loader2, Sparkles, Wand2, Beaker, LineChart as LineChartIcon } from 'lucide-react';
import { handleChartExplanation, handleScenarioSimulation } from '@/app/actions';
import { oceanHealthData, oceanHealthConfig } from '@/lib/data';
import type { SimulateScenarioOutput } from '@/ai/flows/simulate-scenario';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import { LineChart, CartesianGrid, XAxis, YAxis, Line } from 'recharts';


export function AiCopilot() {
  const [explanation, setExplanation] = useState('');
  const [isExplanationLoading, setIsExplanationLoading] = useState(false);
  
  const [scenarioInput, setScenarioInput] = useState('');
  const [scenarioResult, setScenarioResult] = useState<SimulateScenarioOutput | null>(null);
  const [isSimulationLoading, setIsSimulationLoading] = useState(false);


  const explainChart = async (chartTitle: string, data: any) => {
    setIsExplanationLoading(true);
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
      setIsExplanationLoading(false);
    }
  };

  const runScenario = async () => {
    if (!scenarioInput) return;
    setIsSimulationLoading(true);
    setScenarioResult(null);
    try {
      const response = await handleScenarioSimulation({ scenario: scenarioInput });
      setScenarioResult(response);
    } catch (error) {
      console.error('Failed to run simulation:', error);
      setScenarioResult({ explanation: 'Sorry, I was unable to run the simulation.', simulatedData: [] });
    } finally {
      setIsSimulationLoading(false);
    }
  };


  return (
    <div className="h-full p-4 space-y-4 flex flex-col">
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
            disabled={isExplanationLoading}
          >
            {isExplanationLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Explain Ocean Health Chart
          </Button>
          {isExplanationLoading && <div className="flex justify-center items-center p-4"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>}
          {explanation && (
            <div className="p-3 bg-primary/10 rounded-lg">
                <p className="text-sm text-primary-foreground/90 whitespace-pre-wrap">{explanation}</p>
            </div>
          )}
        </CardContent>
      </Card>
      
      <Separator />

      <Card className="bg-background/50">
        <CardHeader>
          <CardTitle className="text-base">Scenario Simulator</CardTitle>
          <CardDescription className="text-xs">
            Project the impact of potential environmental changes.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input 
            placeholder="e.g., Increase temperature by 3°C"
            value={scenarioInput}
            onChange={(e) => setScenarioInput(e.target.value)}
            disabled={isSimulationLoading}
          />
          <Button
            size="sm"
            variant="outline"
            className="w-full"
            onClick={runScenario}
            disabled={isSimulationLoading || !scenarioInput}
          >
            {isSimulationLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Beaker className="mr-2 h-4 w-4" />}
            Run Scenario
          </Button>
        </CardContent>
      </Card>

      {isSimulationLoading && <div className="flex justify-center items-center p-4"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>}

      {scenarioResult && (
        <div className="flex-grow flex flex-col mt-4">
            <Card className="bg-secondary flex-grow flex flex-col">
                <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2"><LineChartIcon className="h-5 w-5" /> Scenario Projection</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col space-y-4">
                    <p className="text-xs text-muted-foreground whitespace-pre-wrap">{scenarioResult.explanation}</p>
                    <div className="flex-grow min-h-[200px]">
                      <ChartContainer config={oceanHealthConfig} className="h-full w-full">
                        <LineChart data={scenarioResult.simulatedData}>
                          <CartesianGrid vertical={false} />
                          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} fontSize={10} />
                          <YAxis tickMargin={8} fontSize={10} />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <ChartLegend content={<ChartLegendContent />} />
                          {Object.keys(oceanHealthConfig).map((key) => (
                            <Line
                              key={key}
                              dataKey={key}
                              type="monotone"
                              stroke={`var(--color-${key})`}
                              strokeWidth={2}
                              dot={false}
                            />
                          ))}
                        </LineChart>
                      </ChartContainer>
                    </div>
                </CardContent>
            </Card>
        </div>
      )}

    </div>
  );
}
