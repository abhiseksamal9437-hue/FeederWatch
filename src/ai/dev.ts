import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-fault-patterns.ts';
import '@/ai/flows/predict-potential-feeder-trips.ts';