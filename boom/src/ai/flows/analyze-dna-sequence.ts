'use server';
/**
 * @fileOverview Analyzes a raw DNA sequence to provide genomic insights.
 *
 * - analyzeDnaSequence - A function that interprets a DNA sequence.
 * - AnalyzeDnaSequenceInput - The input type for the analyzeDnaSequence function.
 * - AnalyzeDnaSequenceOutput - The return type for the analyzeDnaSequence function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const AnalyzeDnaSequenceInputSchema = z.object({
  sequence: z
    .string()
    .min(50, 'DNA sequence must be at least 50 characters long.')
    .regex(/^[ACGTNacgtn\s]+$/, 'Sequence can only contain A, C, G, T, N characters and whitespace.'),
});
export type AnalyzeDnaSequenceInput = z.infer<typeof AnalyzeDnaSequenceInputSchema>;

const AnalyzeDnaSequenceOutputSchema = z.object({
  gcContent: z
    .number()
    .describe('The percentage of Guanine (G) and Cytosine (C) bases in the sequence, from 0 to 100.'),
  likelyOrganismType: z
    .string()
    .describe('The most likely type of organism the sequence belongs to (e.g., Fish, Bacterium, Mammal, Algae).'),
  potentialGeneFunctions: z
    .array(z.string())
    .describe('A list of potential functions for any identified gene-like regions within the sequence (e.g., "Metabolic enzyme," "Structural protein").'),
  summary: z
    .string()
    .describe('A concise, natural language summary of the analysis findings.'),
});
export type AnalyzeDnaSequenceOutput = z.infer<typeof AnalyzeDnaSequenceOutputSchema>;

export async function analyzeDnaSequence(input: AnalyzeDnaSequenceInput): Promise<AnalyzeDnaSequenceOutput> {
  return analyzeDnaSequenceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeDnaSequencePrompt',
  input: { schema: AnalyzeDnaSequenceInputSchema },
  output: { schema: AnalyzeDnaSequenceOutputSchema },
  prompt: `You are an expert bioinformatician. Analyze the following DNA sequence and provide a structured analysis.

DNA Sequence:
{{{sequence}}}

**Your Task:**
1.  **Calculate GC Content**: Compute the percentage of Guanine and Cytosine bases.
2.  **Identify Likely Organism Type**: Based on patterns, motifs, and GC content, determine the most probable organism category (e.g., Fish, Bacterium, Archaea, Marine Virus, Algae).
3.  **Identify Potential Gene Functions**: Scan the sequence for potential open reading frames (ORFs) or known functional motifs. Infer and list 2-3 likely functions for any significant regions you find. Be speculative but grounded in common biological functions.
4.  **Provide a Summary**: Write a brief, high-level summary of your findings, as you would for a research colleague.
`,
});


const analyzeDnaSequenceFlow = ai.defineFlow(
  {
    name: 'analyzeDnaSequenceFlow',
    inputSchema: AnalyzeDnaSequenceInputSchema,
    outputSchema: AnalyzeDnaSequenceOutputSchema,
  },
  async ({ sequence }) => {
    // Pre-process sequence: remove whitespace and convert to uppercase
    const cleanedSequence = sequence.replace(/\s/g, '').toUpperCase();
    
    const { output } = await prompt({ sequence: cleanedSequence });
    
    // Server-side calculation of GC content as a fallback/verification
    const gContent = (cleanedSequence.match(/G/g) || []).length;
    const cContent = (cleanedSequence.match(/C/g) || []).length;
    const calculatedGcContent = ((gContent + cContent) / cleanedSequence.length) * 100;

    // The AI's calculation is preferred, but we can use our own if it fails
    if (output && output.gcContent === undefined) {
      output.gcContent = parseFloat(calculatedGcContent.toFixed(2));
    } else if (output) {
      // Ensure the AI's number is formatted nicely
      output.gcContent = parseFloat(output.gcContent.toFixed(2));
    }

    return output!;
  }
);
