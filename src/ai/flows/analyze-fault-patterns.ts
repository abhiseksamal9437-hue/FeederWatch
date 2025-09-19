'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing fault patterns and suggesting potential root causes.
 *
 * The flow takes fault data as input and uses an LLM to identify patterns and suggest possible causes.
 *
 * @Exported Members:
 *   - `analyzeFaultPatterns`: Async function to trigger the fault pattern analysis flow.
 *   - `AnalyzeFaultPatternsInput`: Zod schema and TypeScript type definition for the input to the flow.
 *   - `AnalyzeFaultPatternsOutput`: Zod schema and TypeScript type definition for the output of the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Input schema for the analyzeFaultPatterns flow.
 */
const AnalyzeFaultPatternsInputSchema = z.object({
  faultData: z
    .string()
    .describe(
      'A JSON string containing an array of fault events. Each event should include details like fault type, affected phase(s), current values (Ia, Ib, Ic), timestamps, and any available remarks.'
    ),
});

export type AnalyzeFaultPatternsInput = z.infer<typeof AnalyzeFaultPatternsInputSchema>;

/**
 * Output schema for the analyzeFaultPatterns flow.
 */
const AnalyzeFaultPatternsOutputSchema = z.object({
  rootCauseSuggestions: z
    .string()
    .describe(
      'A human-readable string containing potential root cause suggestions based on the analyzed fault patterns.'
    ),
});

export type AnalyzeFaultPatternsOutput = z.infer<typeof AnalyzeFaultPatternsOutputSchema>;

/**
 * Wrapper function to trigger the analyzeFaultPatterns flow.
 *
 * @param {AnalyzeFaultPatternsInput} input - The input data for the flow.
 * @returns {Promise<AnalyzeFaultPatternsOutput>} - A promise resolving to the output of the flow.
 */
export async function analyzeFaultPatterns(
  input: AnalyzeFaultPatternsInput
): Promise<AnalyzeFaultPatternsOutput> {
  return analyzeFaultPatternsFlow(input);
}

const analyzeFaultPatternsPrompt = ai.definePrompt({
  name: 'analyzeFaultPatternsPrompt',
  input: {schema: AnalyzeFaultPatternsInputSchema},
  output: {schema: AnalyzeFaultPatternsOutputSchema},
  prompt: `You are an expert power system engineer specializing in fault analysis.

  Analyze the provided fault data and suggest potential root causes for the observed fault patterns.
  Consider factors such as the types of faults, affected phases, current values, timestamps, and any provided remarks.

  Provide your suggestions in a clear and concise manner.

  Fault Data:
  {{faultData}}`,
});

/**
 * Genkit flow definition for analyzing fault patterns and suggesting potential root causes.
 */
const analyzeFaultPatternsFlow = ai.defineFlow(
  {
    name: 'analyzeFaultPatternsFlow',
    inputSchema: AnalyzeFaultPatternsInputSchema,
    outputSchema: AnalyzeFaultPatternsOutputSchema,
  },
  async input => {
    try {
      // Parse the fault data to ensure it's valid JSON.
      JSON.parse(input.faultData);
    } catch (error) {
      throw new Error('Invalid JSON format for faultData: ' + error);
    }

    const {output} = await analyzeFaultPatternsPrompt(input);
    return output!;
  }
);
