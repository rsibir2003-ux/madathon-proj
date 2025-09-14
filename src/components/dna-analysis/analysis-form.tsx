'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState } from 'react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { handleDnaAnalysis } from '@/app/actions';
import type { AnalyzeDnaSequenceOutput } from '@/ai/flows/analyze-dna-sequence';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Loader2, TestTube2, BrainCircuit, Dna, FileText } from 'lucide-react';
import { Separator } from '../ui/separator';

const formSchema = z.object({
  sequence: z
    .string()
    .min(50, 'DNA sequence must be at least 50 characters long.')
    .regex(/^[ACGTNacgtn\s]+$/, 'Sequence can only contain A, C, G, T, N characters.'),
});

const dnaSequenceExample = "TCCTGATCGTTCGAAACGCGGGGCCGTTTTGCGTTTCTCTTGTGAACAGCGCATTCAACGGCTCCGGGCCGTGACCCCAGCTGGGACCGGCATTCTCTCCCCGTTCTGGGCCTTGGTCGGCTGTATACCTTACCATTTATCGTCACCAGAATTTAGTTCCGCCCCGTGACATACGCCGTTAATGAGGCGCCGGAGCCAGATGAGTCTTGGGCCGCCGGAAAGTGACCGACGGTTTCCCCGGGTAGAGTTCTTAGTATATATTTACTACGATATTTTCTGGAGCGTTCTAGTTGGAGACTGTGGAGGTCAGCCCGCTATAGCCTCCTGAACGCACGAGAACGCAGGAAGGATGATGTGAGTTCCGTCCGTATAATACGTCAATCAAACTTCGCGCTATCGC";

export function DnaAnalysisForm() {
  const [result, setResult] = useState<AnalyzeDnaSequenceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sequence: dnaSequenceExample,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await handleDnaAnalysis(values);
      setResult(response);
    } catch (error) {
      console.error('DNA Analysis failed:', error);
      // Optionally, show a toast notification with the error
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
            name="sequence"
            render={({ field }) => (
              <FormItem>
                <FormLabel>DNA Sequence</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Paste your DNA sequence here..."
                    className="min-h-[200px] font-mono text-xs"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} size="lg">
            {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <BrainCircuit className="mr-2 h-5 w-5" />}
            Analyze Sequence
          </Button>
        </form>
      </Form>

      {isLoading && (
        <div className="text-center p-8">
            <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
            <p className="mt-4 text-muted-foreground">AI is performing bioinformatic analysis...</p>
        </div>
      )}

      {result && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>AI Bioinformatic Report</CardTitle>
            <CardDescription>Generated on {new Date().toLocaleString()}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="p-4 rounded-lg bg-secondary/50 border-l-4 border-primary">
                <h3 className="font-semibold flex items-center gap-2 mb-2"><FileText className="w-5 h-5"/>Analysis Summary</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.summary}</p>
            </div>
            
            <Separator />

            <div className="grid md:grid-cols-2 gap-6">
                <div className='space-y-4'>
                    <h3 className="font-semibold flex items-center gap-2"><Dna className="w-5 h-5 text-blue-400"/>Key Metrics</h3>
                    <div className="flex justify-between items-center text-sm p-3 bg-secondary/50 rounded-lg">
                        <span className="font-medium">Likely Organism Type</span>
                        <span className="font-bold text-primary">{result.likelyOrganismType}</span>
                    </div>
                     <div className="flex justify-between items-center text-sm p-3 bg-secondary/50 rounded-lg">
                        <span className="font-medium">GC Content</span>
                        <span className="font-bold">{result.gcContent}%</span>
                    </div>
                </div>
                <div>
                     <h3 className="font-semibold flex items-center gap-2 mb-2"><TestTube2 className="w-5 h-5 text-green-500"/>Potential Gene Functions</h3>
                     <ul className="space-y-2">
                        {result.potentialGeneFunctions.map((func, index) => (
                             <li key={index} className="flex items-start gap-3 text-sm">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0"/>
                                <span>{func}</span>
                            </li>
                        ))}
                     </ul>
                </div>
            </div>

          </CardContent>
        </Card>
      )}
    </div>
  );
}
