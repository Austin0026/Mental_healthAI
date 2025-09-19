'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a personalized safety plan.
 *
 * The safety plan includes coping strategies, contact information for trusted individuals,
 * and local resources to help users in crisis situations.
 *
 * @exports generateSafetyPlan - A function to trigger the safety plan generation flow.
 * @exports SafetyPlanInput - The input type for the generateSafetyPlan function.
 * @exports SafetyPlanOutput - The output type for the generateSafetyPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the safety plan generation flow.
const SafetyPlanInputSchema = z.object({
  copingStrategies: z
    .string()
    .describe(
      'A list of coping strategies that the user finds helpful during a crisis.'
    ),
  trustedIndividuals: z
    .string()
    .describe(
      'A list of trusted individuals with their contact information who can provide support.'
    ),
  localResources: z
    .string()
    .describe(
      'A list of local mental health resources, including crisis hotlines and mental health professionals.'
    ),
  emergencyNumber: z.string().describe('The local emergency number.'),
  localCrisisLine: z.string().describe('The local crisis line number.'),
  userLocale: z.string().describe('The user locale.'),
});

export type SafetyPlanInput = z.infer<typeof SafetyPlanInputSchema>;

// Define the output schema for the safety plan generation flow.
const SafetyPlanOutputSchema = z.object({
  safetyPlan: z
    .string()
    .describe(
      'A personalized safety plan that includes coping strategies, contact information for trusted individuals, and local resources.'
    ),
});

export type SafetyPlanOutput = z.infer<typeof SafetyPlanOutputSchema>;

// Define the main function that triggers the safety plan generation flow.
export async function generateSafetyPlan(
  input: SafetyPlanInput
): Promise<SafetyPlanOutput> {
  return safetyPlanFlow(input);
}

// Define the prompt for generating the safety plan.
const safetyPlanPrompt = ai.definePrompt({
  name: 'safetyPlanPrompt',
  input: {schema: SafetyPlanInputSchema},
  output: {schema: SafetyPlanOutputSchema},
  prompt: `You are a mental health assistant that helps users create a personalized safety plan.

  Create a comprehensive safety plan using the following information provided by the user:

  Coping Strategies: {{{copingStrategies}}}
  Trusted Individuals: {{{trustedIndividuals}}}
  Local Resources: {{{localResources}}}
  Emergency Number: {{{emergencyNumber}}}
  Local Crisis Line: {{{localCrisisLine}}}
  User Locale: {{{userLocale}}}

  The safety plan should be easy to understand and follow during a crisis. Include clear steps
  and contact information. Consider including grounding techniques, breathing exercises,
  and reminders of the user's strengths.

  The safety plan should be written in a warm, supportive, and non-judgmental tone.
  `,
});

// Define the Genkit flow for generating the safety plan.
const safetyPlanFlow = ai.defineFlow(
  {
    name: 'safetyPlanFlow',
    inputSchema: SafetyPlanInputSchema,
    outputSchema: SafetyPlanOutputSchema,
  },
  async input => {
    const {output} = await safetyPlanPrompt(input);
    return output!;
  }
);
