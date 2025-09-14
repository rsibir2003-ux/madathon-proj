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
import { handleAnalysis, handleSuggestion } from '@/app/actions';
import type { EnableCrossDisciplinaryAnalysisOutput } from '@/ai/flows/enable-cross-disciplinary-analysis';
import type { GetAnalysisSuggestionInput } from '@/ai/flows/get-analysis-suggestion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Loader2, Zap, BrainCircuit, Droplets, CheckCircle, AlertTriangle, Sparkles } from 'lucide-react';
import { Progress } from '../ui/progress';

const formSchema = z.object({
  oceanParameters: z.string().min(10, 'Please describe the ocean parameters.'),
  biodiversityData: z.string().min(10, 'Please describe the biodiversity data.'),
  fishDistributionData: z.string().min(10, 'Please describe the fish distribution data.'),
  ecosystemHealthData: z.string().min(10, 'Please describe the ecosystem health data.'),
});

type FormSchemaType = z.infer<typeof formSchema>;
type FieldName = keyof FormSchemaType;

export function AnalysisForm() {
  const [result, setResult] = useState<EnableCrossDisciplinaryAnalysisOutput | null>(null);
  const [isAnalysisLoading, setIsAnalysisLoading] = useState(false);
  const [isSuggestionLoading, setIsSuggestionLoading] = useState<FieldName | null>(null);

  const form = useForm<FormSchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      oceanParameters: '',
      biodiversityData: '',
      fishDistributionData: '',
      ecosystemHealthData: '',
    },
  });

  async function getSuggestion(category: FieldName) {
    setIsSuggestionLoading(category);
    try {
        const response = await handleSuggestion({ category });
        form.setValue(category, response.suggestion, { shouldValidate: true });
    } catch (error) {
        console.error(`Failed to get suggestion for ${category}:`, error);
        // Optionally show a toast notification here
    } finally {
        setIsSuggestionLoading(null);
    }
  }

  async function onSubmit(values: FormSchemaType) {
    setIsAnalysisLoading(true);
    setResult(null);
    try {
      const response = await handleAnalysis(values);
      setResult(response);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalysisLoading(false);
    }
  }
  
  const renderSuggestionButton = (fieldName: FieldName, label: string) => (
    <div className="flex justify-between items-center">
        <FormLabel>{label}</FormLabel>
        <Button 
            type="button" 
            variant="ghost" 
            size="sm" 
            onClick={() => getSuggestion(fieldName)}
            disabled={!!isSuggestionLoading}
            className="text-xs h-7"
        >
            {isSuggestionLoading === fieldName ? (
                <Loader2 className="mr-2 h-3 w-3 animate-spin" />
            ) : (
                <Sparkles className="mr-2 h-3 w-3 text-yellow-400" />
            )}
            Generate Suggestion
        </Button>
    </div>
  );


  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="oceanParameters"
              render={({ field }) => (
                <FormItem>
                  {renderSuggestionButton('oceanParameters', 'Ocean Parameters')}
                  <FormControl>
                    <Textarea className='h-36' placeholder="Describe temperature, salinity, oxygen levels..." {...field} />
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
                  {renderSuggestionButton('biodiversityData', 'Biodiversity Data')}
                  <FormControl>
                    <Textarea className='h-36' placeholder="Describe plankton blooms, species density..." {...field} />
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
                  {renderSuggestionButton('fishDistributionData', 'Fish Distribution Data')}
                  <FormControl>
                    <Textarea className='h-36' placeholder="Describe population shifts, spawning ground changes..." {...field} />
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
                  {renderSuggestionButton('ecosystemHealthData', 'Ecosystem Health Data')}
                  <FormControl>
                    <Textarea className='h-36' placeholder="Describe coral bleaching, turbidity, eDNA findings..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" disabled={isAnalysisLoading || !!isSuggestionLoading} size="lg">
            {isAnalysisLoading ? (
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

      {isAnalysisLoading && (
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
