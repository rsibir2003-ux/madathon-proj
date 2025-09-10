'use server';
/**
 * @fileOverview AI-powered cross-disciplinary correlation analysis for marine research.
 *
 * - enableCrossDisciplinaryAnalysis - A function that enables cross-disciplinary correlation analysis.
 * - EnableCrossDisciplinaryAnalysisInput - The input type for the enableCrossDisciplinaryAnalysis function.
 * - EnableCrossDisciplinaryAnalysisOutput - The return type for the enableCrossDisciplinaryAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const EnableCrossDisciplinaryAnalysisInputSchema = z.object({
  oceanParameters: z
    .string()
    .describe(
      'A description of ocean parameters such as temperature, salinity, and oxygen levels.'
    ),
  biodiversityData: z
    .string()
    .describe('A description of biodiversity data, including species counts and distribution.'),
  fishDistributionData: z
    .string()
    .describe('A description of fish distribution data, including species locations and populations.'),
  ecosystemHealthData: z
    .string()
    .describe('A description of ecosystem health data, including habitat quality and pollution levels.'),
});
export type EnableCrossDisciplinaryAnalysisInput = z.infer<
  typeof EnableCrossDisciplinaryAnalysisInputSchema
>;

const EnableCrossDisciplinaryAnalysisOutputSchema = z.object({
  analysisSummary: z
    .string()
    .describe(
      'A summary of the cross-disciplinary correlation analysis, highlighting key relationships and drivers in the marine environment.'
    ),
});
export type EnableCrossDisciplinaryAnalysisOutput = z.infer<
  typeof EnableCrossDisciplinaryAnalysisOutputSchema
>;

export async function enableCrossDisciplinaryAnalysis(
  input: EnableCrossDisciplinaryAnalysisInput
): Promise<EnableCrossDisciplinaryAnalysisOutput> {
  return enableCrossDisciplinaryAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'crossDisciplinaryAnalysisPrompt',
  input: {schema: EnableCrossDisciplinaryAnalysisInputSchema},
  output: {schema: EnableCrossDisciplinaryAnalysisOutputSchema},
  prompt: `You are an expert marine researcher.

You will use the provided ocean parameters, biodiversity data, fish distribution data, and ecosystem health data to perform a cross-disciplinary correlation analysis.

Your analysis should identify and explain key relationships and drivers in the marine environment.

Ocean Parameters: {{{oceanParameters}}}
Biodiversity Data: {{{biodiversityData}}}
Fish Distribution Data: {{{fishDistributionData}}}
Ecosystem Health Data: {{{ecosystemHealthData}}}

Analysis Summary:`,
});

const enableCrossDisciplinaryAnalysisFlow = ai.defineFlow(
  {
    name: 'enableCrossDisciplinaryAnalysisFlow',
    inputSchema: EnableCrossDisciplinaryAnalysisInputSchema,
    outputSchema: EnableCrossDisciplinaryAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
