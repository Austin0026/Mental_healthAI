import { config } from 'dotenv';
config();

import '@/ai/flows/crisis-detection.ts';
import '@/ai/flows/initial-assessment.ts';
import '@/ai/flows/safety-plan-generation.ts';
import '@/ai/flows/personalized-support.ts';