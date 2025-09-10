'use server';
/**
 * @fileOverview AI-powered report generation for oceanographic trends, ecosystem health, and species distribution.
 *
 * - generateOceanographicReport - A function that generates the report.
 * - GenerateOceanographicReportInput - The input type for the generateOceanographicReport function.
 * - GenerateOceanographicReportOutput - The return type for the generateOceanographicReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateOceanographicReportInputSchema = z.object({
  reportType: z
    .string()
    .describe(
      'The type of report to generate: oceanographic trends, ecosystem health, or species distribution.'
    ),
  timePeriod: z
    .string()
    .describe(
      'The time period for the report, e.g., weekly, monthly, or annually.'
    ),
  additionalContext: z
    .string()
    .optional()
    .describe('Any additional context or specific requirements for the report.'),
});
export type GenerateOceanographicReportInput = z.infer<
  typeof GenerateOceanographicReportInputSchema
>;

const GenerateOceanographicReportOutputSchema = z.object({
  reportTitle: z.string().describe('The title of the generated report.'),
  reportSummary: z.string().describe('A summary of the key findings.'),
  reportDetails: z.string().describe('Detailed information and analysis.'),
  actionableInsights: z
    .string()
    .describe('Actionable insights and recommendations.'),
});
export type GenerateOceanographicReportOutput = z.infer<
  typeof GenerateOceanographicReportOutputSchema
>;

export async function generateOceanographicReport(
  input: GenerateOceanographicReportInput
): Promise<GenerateOceanographicReportOutput> {
  return generateOceanographicReportFlow(input);
}

const generateOceanographicReportPrompt = ai.definePrompt({
  name: 'generateOceanographicReportPrompt',
  input: {schema: GenerateOceanographicReportInputSchema},
  output: {schema: GenerateOceanographicReportOutputSchema},
  prompt: `You are an expert marine scientist tasked with generating a report.

  The report should cover: {{{reportType}}}
  For the time period: {{{timePeriod}}}.
  Here is some additional context: {{{additionalContext}}}

  Generate a report with a title, summary, detailed information, and actionable insights.
  `,
});

const generateOceanographicReportFlow = ai.defineFlow(
  {
    name: 'generateOceanographicReportFlow',
    inputSchema: GenerateOceanographicReportInputSchema,
    outputSchema: GenerateOceanographicReportOutputSchema,
  },
  async input => {
    const {output} = await generateOceanographicReportPrompt(input);
    return output!;
  }
);
