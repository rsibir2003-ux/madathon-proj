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
  keyCorrelations: z
    .string()
    .describe(
      'A numbered or bulleted list of the most significant correlations found between the datasets.'
    ),
  potentialDrivers: z
    .string()
    .describe(
      'An analysis of the likely causal factors or drivers behind the observed correlations.'
    ),
  projectedImpact: z
    .string()
    .describe(
      'A projection of the potential short-term and long-term impacts on the marine ecosystem if the current trends continue.'
    ),
  confidenceScore: z
    .number()
    .min(0)
    .max(100)
    .describe(
      'A confidence score (0-100) representing the AI\'s confidence in the analysis based on the provided data quality and clarity.'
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
  prompt: `You are an expert marine researcher and data scientist for a global oceanographic institute.

You will perform a cross-disciplinary correlation analysis on the provided datasets. Your analysis must identify and explain key relationships and drivers in the marine environment, focusing on cause-and-effect.

**Input Data:**
- **Ocean Parameters:** {{{oceanParameters}}}
- **Biodiversity Data:** {{{biodiversityData}}}
- **Fish Distribution Data:** {{{fishDistributionData}}}
- **Ecosystem Health Data:** {{{ecosystemHealthData}}}

**Your Task:**
Generate a structured analysis containing the following fields:
1.  **keyCorrelations**: Identify the most significant statistical and logical correlations. Present as a concise list.
2.  **potentialDrivers**: Analyze and explain the underlying causes for these correlations. What is driving these changes?
3.  **projectedImpact**: Based on the trends, project the likely future impacts on the ecosystem, including species health, biodiversity, and commercial fisheries.
4.  **confidenceScore**: Provide a numerical score from 0 to 100 representing your confidence in this analysis, considering the completeness and coherence of the input data. A higher score means higher confidence.
`,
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
