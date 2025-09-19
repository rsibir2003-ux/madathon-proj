'use server';
/**
 * @fileOverview AI-powered multi-scenario simulator for ecosystem modeling.
 *
 * - simulateMultiScenario - A function that simulates the impact of multiple scenarios.
 * - SimulateMultiScenarioInput - The input type for the simulateMultiScenario function.
 * - SimulateMultiScenarioOutput - The return type for the simulateMultiScenario function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { oceanHealthData } from '@/lib/data';

const SimulateMultiScenarioInputSchema = z.object({
  scenarios: z
    .array(z.string())
    .describe(
      'An array of natural language descriptions of the scenarios to simulate, e.g., ["Increase sea temperature by 2°C", "A 20% decrease in oxygen levels"].'
    ),
});
export type SimulateMultiScenarioInput = z.infer<typeof SimulateMultiScenarioInputSchema>;

const DataPointSchema = z.object({
    month: z.string(),
    temperature_c: z.number(),
    salinity_psu: z.number(),
    oxygen_mgL: z.number(),
    chlorophyll_ugL: z.number(),
    turbidity_NTU: z.number(),
    nitrate_uM: z.number(),
    phosphate_uM: z.number(),
    silicate_uM: z.number(),
});

const SingleScenarioResultSchema = z.object({
  scenario: z.string(),
  explanation: z
    .string()
    .describe(
      'A natural language explanation of the projected impacts of the scenario, including warnings and potential consequences.'
    ),
  simulatedData: z
    .array(DataPointSchema)
    .describe(
      'The simulated dataset after applying the scenario modifications. This data can be used to render a projection chart.'
    ),
});

const SimulateMultiScenarioOutputSchema = z.array(SingleScenarioResultSchema);

export type SimulateMultiScenarioOutput = z.infer<typeof SimulateMultiScenarioOutputSchema>;

export async function simulateMultiScenario(
  input: SimulateMultiScenarioInput
): Promise<SimulateMultiScenarioOutput> {
  return simulateMultiScenarioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'simulateMultiScenarioPrompt',
  input: {
    schema: z.object({
      scenario: z.string().describe("A single scenario description."),
      originalData: z.string().describe("The original dataset in JSON format."),
    }),
  },
  output: {schema: SingleScenarioResultSchema.omit({ scenario: true })},
  prompt: `You are an expert marine ecosystem modeler for the AquaInsight platform. Your task is to simulate a single scenario and project its impact on oceanographic data.

Analyze the user's scenario: "{{{scenario}}}"

Apply this scenario to the following original dataset:
\`\`\`json
{{{originalData}}}
\`\`\`

Your response must include two parts:
1.  **explanation**: A natural language explanation of the projected impacts. If the scenario results in dangerous conditions (e.g., hypoxia, extreme temperatures), issue a clear warning. Describe the likely consequences on marine life (e.g., coral bleaching, fish stress).
2.  **simulatedData**: The full dataset with the scenario modifications applied. The JSON structure must match the original data. Modify the values for each data point based on the user's scenario. For example, if the scenario is "increase temperature by 2 degrees", add 2 to the 'temperature_c' value for every entry in the dataset.
`,
});

const simulateMultiScenarioFlow = ai.defineFlow(
  {
    name: 'simulateMultiScenarioFlow',
    inputSchema: SimulateMultiScenarioInputSchema,
    outputSchema: SimulateMultiScenarioOutputSchema,
  },
  async ({ scenarios }) => {
    const originalData = oceanHealthData.map(({timestamp, location_id, current_speed_ms, current_direction_deg, ...rest}) => rest);
    const originalDataString = JSON.stringify(originalData, null, 2);

    const simulationPromises = scenarios.map(async (scenario) => {
      const { output } = await prompt({
        scenario,
        originalData: originalDataString,
      });
      return {
        ...output!,
        scenario,
      };
    });

    const results = await Promise.all(simulationPromises);
    return results;
  }
);
