'use server';
/**
 * @fileOverview A data standardization AI agent.
 *
 * - standardizeDiverseDataSets - A function that handles the standardization of diverse datasets.
 * - StandardizeDiverseDataSetsInput - The input type for the standardizeDiverseDataSets function.
 * - StandardizeDiverseDataSetsOutput - The return type for the standardizeDiverseDataSets function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StandardizeDiverseDataSetsInputSchema = z.object({
  datasetDescription: z
    .string()
    .describe('The description of the dataset including its type and format.'),
  dataset: z.string().describe('The dataset to standardize.'),
});
export type StandardizeDiverseDataSetsInput = z.infer<typeof StandardizeDiverseDataSetsInputSchema>;

const StandardizeDiverseDataSetsOutputSchema = z.object({
  standardizedDataset: z
    .string()
    .describe('The standardized dataset in a consistent format.'),
  standardizationReport: z
    .string()
    .describe('A report detailing the standardization process and any issues encountered.'),
});
export type StandardizeDiverseDataSetsOutput = z.infer<typeof StandardizeDiverseDataSetsOutputSchema>;

export async function standardizeDiverseDataSets(
  input: StandardizeDiverseDataSetsInput
): Promise<StandardizeDiverseDataSetsOutput> {
  return standardizeDiverseDataSetsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'standardizeDiverseDataSetsPrompt',
  input: {schema: StandardizeDiverseDataSetsInputSchema},
  output: {schema: StandardizeDiverseDataSetsOutputSchema},
  prompt: `You are an expert data standardization specialist.

You will receive a dataset and a description of the dataset. You will standardize the dataset into a consistent format, and provide a report detailing the standardization process and any issues encountered.

Dataset Description: {{{datasetDescription}}}
Dataset: {{{dataset}}}`,
});

const standardizeDiverseDataSetsFlow = ai.defineFlow(
  {
    name: 'standardizeDiverseDataSetsFlow',
    inputSchema: StandardizeDiverseDataSetsInputSchema,
    outputSchema: StandardizeDiverseDataSetsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
