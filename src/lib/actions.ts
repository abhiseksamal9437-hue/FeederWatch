'use server';

import {
  analyzeFaultPatterns,
  type AnalyzeFaultPatternsInput,
  type AnalyzeFaultPatternsOutput,
} from '@/ai/flows/analyze-fault-patterns';
import {
  predictPotentialFeederTrips,
  type PredictPotentialFeederTripsInput,
  type PredictPotentialFeederTripsOutput,
} from '@/ai/flows/predict-potential-feeder-trips';
import { z } from 'zod';

const predictSchema = z.object({
  feederId: z.string(),
  currentIa: z.coerce.number(),
  currentIb: z.coerce.number(),
  currentIc: z.coerce.number(),
});

type PredictState = {
  result?: PredictPotentialFeederTripsOutput;
  error?: string;
  success: boolean;
};

export async function getPrediction(
  prevState: PredictState,
  formData: FormData
): Promise<PredictState> {
  const validatedFields = predictSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      error: 'Invalid form data.',
      success: false,
    };
  }

  const input: PredictPotentialFeederTripsInput = {
    ...validatedFields.data,
    timestamp: new Date().toISOString(),
  };

  try {
    const result = await predictPotentialFeederTrips(input);
    return { result, success: true };
  } catch (e: any) {
    return { error: e.message || 'An unknown error occurred.', success: false };
  }
}

const analyzeSchema = z.object({
  faultData: z.string().min(1, 'Fault data cannot be empty.'),
});

type AnalyzeState = {
  result?: AnalyzeFaultPatternsOutput;
  error?: string;
  success: boolean;
};

export async function getAnalysis(
  prevState: AnalyzeState,
  formData: FormData
): Promise<AnalyzeState> {
  const validatedFields = analyzeSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      error: 'Invalid form data.',
      success: false,
    };
  }

  try {
    // Validate if faultData is valid JSON
    JSON.parse(validatedFields.data.faultData);
  } catch (error) {
    return {
      error: 'Invalid JSON format for fault data.',
      success: false
    };
  }

  const input: AnalyzeFaultPatternsInput = {
    faultData: validatedFields.data.faultData,
  };

  try {
    const result = await analyzeFaultPatterns(input);
    return { result, success: true };
  } catch (e: any) {
    return { error: e.message || 'An unknown error occurred.', success: false };
  }
}
