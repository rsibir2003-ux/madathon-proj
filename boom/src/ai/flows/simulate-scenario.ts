'use server';
/**
 * @fileOverview AI-powered scenario simulator for ecosystem modeling.
 *
 * - simulateScenario - A function that simulates the impact of a given scenario.
 * - SimulateScenarioInput - The input type for the simulateScenario function.
 * - SimulateScenarioOutput - The return type for the simulateScenario function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { oceanHealthData } from '@/lib/data';

const SimulateScenarioInputSchema = z.object({
  scenario: z
    .string()
    .describe(
      'A natural language description of the scenario to simulate, e.g., "Increase sea temperature by 2°C" or "A 20% decrease in oxygen levels".'
    ),
});
export type SimulateScenarioInput = z.infer<typeof SimulateScenarioInputSchema>;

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

const SimulateScenarioOutputSchema = z.object({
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
export type SimulateScenarioOutput = z.infer<typeof SimulateScenarioOutputSchema>;

export async function simulateScenario(
  input: SimulateScenarioInput
): Promise<SimulateScenarioOutput> {
  return simulateScenarioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'simulateScenarioPrompt',
  input: {
    schema: z.object({
      scenario: SimulateScenarioInputSchema.shape.scenario,
      originalData: z.string().describe("The original dataset in JSON format."),
    }),
  },
  output: {schema: SimulateScenarioOutputSchema},
  prompt: `You are an expert marine ecosystem modeler for the AquaInsight platform. Your task is to simulate a scenario and project its impact on oceanographic data.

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

const simulateScenarioFlow = ai.defineFlow(
  {
    name: 'simulateScenarioFlow',
    inputSchema: SimulateScenarioInputSchema,
    outputSchema: SimulateScenarioOutputSchema,
  },
  async ({ scenario }) => {
    const originalData = oceanHealthData.map(({timestamp, location_id, current_speed_ms, current_direction_deg, ...rest}) => rest);
    
    const {output} = await prompt({
      scenario,
      originalData: JSON.stringify(originalData, null, 2),
    });
    return output!;
  }
);
