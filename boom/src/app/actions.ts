'use server';

import { enableCrossDisciplinaryAnalysis } from '@/ai/flows/enable-cross-disciplinary-analysis';
import { generateOceanographicReport } from '@/ai/flows/generate-oceanographic-reports';
import { standardizeDiverseDataSets } from '@/ai/flows/standardize-diverse-data-sets';
import { supportRealTimeDecisions } from '@/ai/flows/support-real-time-decisions';
import { getChartExplanation } from '@/ai/flows/get-chart-explanation';
import { simulateScenario } from '@/ai/flows/simulate-scenario';
import { simulateMultiScenario } from '@/ai/flows/simulate-multi-scenario';
import { getAnalysisSuggestion } from '@/ai/flows/get-analysis-suggestion';
import { analyzeDnaSequence } from '@/ai/flows/analyze-dna-sequence';
import { z } from 'zod';

const analysisSchema = z.object({
  oceanParameters: z.string(),
  biodiversityData: z.string(),
  fishDistributionData: z.string(),
  ecosystemHealthData: z.string(),
});

export async function handleAnalysis(formData: unknown) {
  const validatedData = analysisSchema.parse(formData);
  return await enableCrossDisciplinaryAnalysis(validatedData);
}

const reportSchema = z.object({
  reportType: z.string(),
  timePeriod: z.string(),
  region: z.string(),
  dataSourceFocus: z.string(),
  additionalContext: z.string().optional(),
});

export async function handleReportGeneration(formData: unknown) {
  const validatedData = reportSchema.parse(formData);
  return await generateOceanographicReport(validatedData);
}

const monitoringSchema = z.object({
  eventDescription: z.string(),
  oceanographicData: z.string().optional(),
  fisheriesData: z.string().optional(),
});

export async function handleRealTimeDecision(formData: unknown) {
  const validatedData = monitoringSchema.parse(formData);
  return await supportRealTimeDecisions(validatedData);
}

const ingestionSchema = z.object({
  datasetDescription: z.string(),
  dataset: z.string(),
});

export async function handleStandardization(formData: unknown) {
    const validatedData = ingestionSchema.parse(formData);
    return await standardizeDiverseDataSets(validatedData);
}

const chartExplanationSchema = z.object({
  chartData: z.string(),
  chartTitle: z.string(),
});

export async function handleChartExplanation(formData: unknown) {
  const validatedData = chartExplanationSchema.parse(formData);
  return await getChartExplanation(validatedData);
}

const scenarioSchema = z.object({
  scenario: z.string(),
});

export async function handleScenarioSimulation(formData: unknown) {
  const validatedData = scenarioSchema.parse(formData);
  return await simulateScenario(validatedData);
}

const multiScenarioSchema = z.object({
  scenarios: z.array(z.string()),
});

export async function handleMultiScenarioSimulation(formData: unknown) {
  const validatedData = multiScenarioSchema.parse(formData);
  return await simulateMultiScenario(validatedData);
}

const GetAnalysisSuggestionInputSchema = z.object({
  category: z.enum([
    'oceanParameters',
    'biodiversityData',
    'fishDistributionData',
    'ecosystemHealthData',
  ]),
});

export async function handleSuggestion(formData: unknown) {
    const validatedData = GetAnalysisSuggestionInputSchema.parse(formData);
    return await getAnalysisSuggestion(validatedData);
}

const DnaSequenceAnalysisSchema = z.object({
    sequence: z.string().min(50, 'DNA sequence must be at least 50 characters long.'),
});

export async function handleDnaAnalysis(formData: unknown) {
    const validatedData = DnaSequenceAnalysisSchema.parse(formData);
    return await analyzeDnaSequence(validatedData);
}
