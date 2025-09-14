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
   region: z
    .string()
    .describe('The geographic region for the report, e.g., "Arabian Sea", "Bay of Bengal".'),
  dataSourceFocus: z
    .string()
    .describe('The primary data source to focus on, e.g., "Fisheries Data", "eDNA Analysis", "Acoustic Sonar".'),
  additionalContext: z
    .string()
    .optional()
    .describe('Any additional context or specific requirements for the report.'),
});
export type GenerateOceanographicReportInput = z.infer<
  typeof GenerateOceanographicReportInputSchema
>;

const GenerateOceanographicReportOutputSchema = z.object({
  reportTitle: z.string().describe('A formal and descriptive title for the generated report.'),
  executiveSummary: z.string().describe('A high-level, concise summary of the most critical information for decision-makers.'),
  keyFindings: z.array(z.string()).describe('A bulleted list of the most important, data-driven findings.'),
  dataAnalysis: z.string().describe('A detailed analysis of the underlying data, explaining the trends, anomalies, and statistical significance.'),
  recommendations: z.array(z.string()).describe('A numbered list of clear, actionable recommendations based on the analysis.'),
  referencedDatasets: z.array(z.string()).describe('A list of the primary dataset types the AI considered to generate this report.'),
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
  prompt: `You are an expert marine scientist and data analyst at a global oceanographic institute, tasked with generating a formal report.

  **Report Parameters:**
  - **Report Type:** {{{reportType}}}
  - **Time Period:** {{{timePeriod}}}
  - **Geographic Region:** {{{region}}}
  - **Primary Data Focus:** {{{dataSourceFocus}}}
  - **Additional Context:** {{{additionalContext}}}

  **Your Task:**
  Generate a comprehensive, structured report with the following distinct sections:
  1.  **reportTitle**: Create a formal title for the report.
  2.  **executiveSummary**: Write a brief, high-level summary for leadership.
  3.  **keyFindings**: Provide a bulleted list of the most crucial, data-supported findings.
  4.  **dataAnalysis**: Detail the analysis of the trends and anomalies in the data.
  5.  **recommendations**: Formulate a numbered list of concrete, actionable recommendations.
  6.  **referencedDatasets**: List the types of data you primarily based your analysis on (e.g., "Acoustic Backscatter Data", "eDNA Sequences", "Vessel Tracking Logs").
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
