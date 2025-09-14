'use server';
/**
 * @fileOverview Generates a sample text suggestion for a specific data category in the cross-disciplinary analysis tool.
 *
 * - getAnalysisSuggestion - A function that generates a text suggestion.
 * - GetAnalysisSuggestionInput - The input type for the getAnalysisSuggestion function.
 * - GetAnalysisSuggestionOutput - The return type for the getAnalysisSuggestion function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export type GetAnalysisSuggestionInput = {
    category: 'oceanParameters' | 'biodiversityData' | 'fishDistributionData' | 'ecosystemHealthData';
};

const GetAnalysisSuggestionOutputSchema = z.object({
  suggestion: z
    .string()
    .describe('A realistic and detailed text suggestion for the specified data category.'),
});
export type GetAnalysisSuggestionOutput = z.infer<
  typeof GetAnalysisSuggestionOutputSchema
>;

export async function getAnalysisSuggestion(
  input: GetAnalysisSuggestionInput
): Promise<GetAnalysisSuggestionOutput> {
  return getAnalysisSuggestionFlow(input);
}

const categoryPrompts = {
    oceanParameters: "Generate a realistic, detailed example for 'Ocean Parameters' data. Include specific metrics like sea surface temperature changes, salinity variations, and dissolved oxygen levels over a defined period and region (e.g., 'Over the last 60 days in the Arabian Sea...').",
    biodiversityData: "Generate a realistic, detailed example for 'Biodiversity Data'. Describe observations like phytoplankton blooms, changes in zooplankton density, and include specific species names (e.g., 'Noctiluca scintillans'). Mention satellite data correlations if applicable.",
    fishDistributionData: "Generate a realistic, detailed example for 'Fish Distribution Data'. Describe shifts in population locations for specific species (e.g., 'Indian Oil Sardine'), and changes in sightings of other species, suggesting spawning ground shifts or other behavioral changes.",
    ecosystemHealthData: "Generate a realistic, detailed example for 'Ecosystem Health Data'. Include observations like minor coral bleaching events, changes in water turbidity near river mouths, and findings from eDNA analysis regarding invasive species.",
};

const getAnalysisSuggestionFlow = ai.defineFlow(
  {
    name: 'getAnalysisSuggestionFlow',
    inputSchema: z.object({ category: z.enum(['oceanParameters', 'biodiversityData', 'fishDistributionData', 'ecosystemHealthData']) }),
    outputSchema: GetAnalysisSuggestionOutputSchema,
  },
  async ({ category }) => {
    const prompt = ai.definePrompt({
        name: `getSuggestionFor${category}Prompt`,
        output: { schema: GetAnalysisSuggestionOutputSchema },
        prompt: categoryPrompts[category],
    });

    const { output } = await prompt({});
    return output!;
  }
);
