'use server';

/**
 * @fileOverview This file implements the Genkit flow for predicting potential feeder trips based on abnormal current readings.
 *
 * - predictPotentialFeederTrips - Predicts potential feeder trips based on current readings and historical data.
 * - PredictPotentialFeederTripsInput - The input type for the predictPotentialFeederTrips function.
 * - PredictPotentialFeederTripsOutput - The return type for the predictPotentialFeederTrips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictPotentialFeederTripsInputSchema = z.object({
  feederId: z.string().describe('The ID of the feeder to analyze.'),
  currentIa: z.number().describe('The current value of phase A.'),
  currentIb: z.number().describe('The current value of phase B.'),
  currentIc: z.number().describe('The current value of phase C.'),
  timestamp: z.string().describe('The timestamp of the current readings (ISO format).'),
});
export type PredictPotentialFeederTripsInput = z.infer<typeof PredictPotentialFeederTripsInputSchema>;

const PredictPotentialFeederTripsOutputSchema = z.object({
  isAbnormal: z.boolean().describe('Whether the current readings are abnormal compared to historical averages.'),
  predictedTripProbability: z.number().describe('The probability of a feeder trip based on the current readings (0-1).'),
  alertMessage: z.string().describe('A predictive alert message indicating potential feeder trip and suggested actions.'),
});
export type PredictPotentialFeederTripsOutput = z.infer<typeof PredictPotentialFeederTripsOutputSchema>;

export async function predictPotentialFeederTrips(input: PredictPotentialFeederTripsInput): Promise<PredictPotentialFeederTripsOutput> {
  return predictPotentialFeederTripsFlow(input);
}

const predictPotentialFeederTripsPrompt = ai.definePrompt({
  name: 'predictPotentialFeederTripsPrompt',
  input: {schema: PredictPotentialFeederTripsInputSchema},
  output: {schema: PredictPotentialFeederTripsOutputSchema},
  prompt: `You are an expert power system analyst specializing in predicting feeder trips.

You will receive current readings for a feeder and must determine if they are abnormal compared to historical averages and predict the probability of a feeder trip.

Based on the current readings, determine if the readings are abnormal. Then, predict the probability of a feeder trip (between 0 and 1).

Finally, generate an alert message that includes the likelihood of a feeder trip, and suggested actions.

Feeder ID: {{{feederId}}}
Current Ia: {{{currentIa}}}
Current Ib: {{{currentIb}}}
Current Ic: {{{currentIc}}}
Timestamp: {{{timestamp}}}`,
});

const predictPotentialFeederTripsFlow = ai.defineFlow(
  {
    name: 'predictPotentialFeederTripsFlow',
    inputSchema: PredictPotentialFeederTripsInputSchema,
    outputSchema: PredictPotentialFeederTripsOutputSchema,
  },
  async input => {
    const {output} = await predictPotentialFeederTripsPrompt(input);
    return output!;
  }
);
