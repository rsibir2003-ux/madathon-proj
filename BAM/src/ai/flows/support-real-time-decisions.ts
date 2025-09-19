'use server';
/**
 * @fileOverview Provides AI recommendations during live oceanographic or fisheries monitoring events to make real-time decisions.
 *
 * - supportRealTimeDecisions - A function that provides AI recommendations for real-time decision-making.
 * - SupportRealTimeDecisionsInput - The input type for the supportRealTimeDecisions function.
 * - SupportRealTimeDecisionsOutput - The return type for the supportRealTimeDecisions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SupportRealTimeDecisionsInputSchema = z.object({
  eventDescription: z.string().describe('Description of the live oceanographic or fisheries monitoring event.'),
  oceanographicData: z.string().optional().describe('Current oceanographic data, if available.'),
  fisheriesData: z.string().optional().describe('Current fisheries data, if available.'),
});
export type SupportRealTimeDecisionsInput = z.infer<typeof SupportRealTimeDecisionsInputSchema>;

const SupportRealTimeDecisionsOutputSchema = z.object({
  recommendation: z.string().describe('AI-powered recommendation for real-time decision-making.'),
  rationale: z.string().describe('Explanation of the AI recommendation, including the data and reasoning behind it.'),
});
export type SupportRealTimeDecisionsOutput = z.infer<typeof SupportRealTimeDecisionsOutputSchema>;

export async function supportRealTimeDecisions(input: SupportRealTimeDecisionsInput): Promise<SupportRealTimeDecisionsOutput> {
  return supportRealTimeDecisionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'supportRealTimeDecisionsPrompt',
  input: {schema: SupportRealTimeDecisionsInputSchema},
  output: {schema: SupportRealTimeDecisionsOutputSchema},
  prompt: `You are an AI assistant providing real-time decision support for fisheries managers during live oceanographic or fisheries monitoring events.

  Based on the event description, oceanographic data, and fisheries data, provide a recommendation and a rationale for the recommendation.

  Event Description: {{{eventDescription}}}
  Oceanographic Data: {{{oceanographicData}}}
  Fisheries Data: {{{fisheriesData}}}

  Recommendation:
  Rationale: `,
});

const supportRealTimeDecisionsFlow = ai.defineFlow(
  {
    name: 'supportRealTimeDecisionsFlow',
    inputSchema: SupportRealTimeDecisionsInputSchema,
    outputSchema: SupportRealTimeDecisionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
