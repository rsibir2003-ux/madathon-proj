'use server';
/**
 * @fileOverview AI-powered chart explanation for the AquaInsight Co-Pilot.
 *
 * - getChartExplanation - A function that generates a natural language explanation for a chart.
 * - GetChartExplanationInput - The input type for the getChartExplanation function.
 * - GetChartExplanationOutput - The return type for the getChartExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const GetChartExplanationInputSchema = z.object({
  chartTitle: z.string().describe('The title of the chart to be explained.'),
  chartData: z
    .string()
    .describe(
      'A JSON string representation of the data used to generate the chart.'
    ),
});
export type GetChartExplanationInput = z.infer<typeof GetChartExplanationInputSchema>;

const GetChartExplanationOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'A concise, natural language explanation of the trends, anomalies, and key insights from the chart data.'
    ),
});
export type GetChartExplanationOutput = z.infer<typeof GetChartExplanationOutputSchema>;

export async function getChartExplanation(
  input: GetChartExplanationInput
): Promise<GetChartExplanationOutput> {
  return getChartExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getChartExplanationPrompt',
  input: {schema: GetChartExplanationInputSchema},
  output: {schema: GetChartExplanationOutputSchema},
  prompt: `You are an expert marine data analyst for the AquaInsight platform. Your task is to explain the provided chart data to a user, who might be a scientist, policymaker, or field researcher.

Analyze the data for the chart titled '{{{chartTitle}}}'. The data is provided as a JSON string.

Chart Data:
\`\`\`json
{{{chartData}}}
\`\`\`

Based on the data, provide a concise explanation. Your explanation should:
1.  Summarize the main trend or pattern shown in the chart.
2.  Point out any significant anomalies, spikes, or dips in the data.
3.  Briefly suggest what these trends or anomalies might indicate in a real-world marine context.
4.  Keep the explanation to 2-3 sentences.
`,
});

const getChartExplanationFlow = ai.defineFlow(
  {
    name: 'getChartExplanationFlow',
    inputSchema: GetChartExplanationInputSchema,
    outputSchema: GetChartExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
