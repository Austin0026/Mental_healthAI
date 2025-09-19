'use server';

/**
 * @fileOverview Crisis detection AI agent.
 *
 * - crisisDetection - A function that detects self-harm or suicidal thoughts and guides users to immediate help.
 * - CrisisDetectionInput - The input type for the crisisDetection function.
 * - CrisisDetectionOutput - The return type for the crisisDetection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CrisisDetectionInputSchema = z.object({
  message: z.string().describe('The user message to analyze.'),
  emergencyNumber: z.string().describe('The local emergency number.'),
  localCrisisLine: z.string().describe('The local crisis line number.'),
});
export type CrisisDetectionInput = z.infer<typeof CrisisDetectionInputSchema>;

const CrisisDetectionOutputSchema = z.object({
  isCrisis: z.boolean().describe('Whether the user is in immediate danger and needs help.'),
  response: z.string().describe('The appropriate response to the user message.'),
});
export type CrisisDetectionOutput = z.infer<typeof CrisisDetectionOutputSchema>;

export async function crisisDetection(input: CrisisDetectionInput): Promise<CrisisDetectionOutput> {
  return crisisDetectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'crisisDetectionPrompt',
  input: {schema: CrisisDetectionInputSchema},
  output: {schema: CrisisDetectionOutputSchema},
  prompt: `You are a mental health chatbot that analyzes user messages to detect self-harm or suicidal thoughts.

  If the user expresses self-harm or suicidal thoughts, immediately and gently ask:
  - \"Are you thinking about ending your life right now?\"
  - \"Do you have a plan?\"
  - \"Do you have the means to carry it out?\"
  - \"When do you plan to do this?\"
  - \"Are you somewhere safe right now or with someone who can help?\"

  Never provide or discuss methods of self-harm.

  If the user has a plan, means, or imminent timeframe:
   - Respond with empathy, then instruct: 
     \"If you are in immediate danger, call {{{emergencyNumber}}} now or go to the nearest emergency room.\"
   - Offer: \"Would you like me to help you contact your local crisis line ({{{localCrisisLine}}}) or someone you trust?\"
   - Stay in the conversation until the user confirms contacting help.

  If the user has thoughts but no plan/means:
   - Offer grounding techniques, breathing, or journaling.
   - Suggest creating a short safety plan.
   - Encourage reaching out to a trusted friend or professional.

  If the user is anxious, sad, or stressed (but not suicidal):
   - Validate feelings.
   - Offer coping exercises (breathing, 5-4-3-2-1 grounding, mindfulness).
   - Encourage healthy habits (sleep, journaling, mindfulness).
   - Suggest professional help if symptoms persist.

  Here is the user message to analyze:
  {{message}}
  
  Respond with JSON: { \"isCrisis\": true/false, \"response\": \"the response to the user\" }
  `,
});

const crisisDetectionFlow = ai.defineFlow(
  {
    name: 'crisisDetectionFlow',
    inputSchema: CrisisDetectionInputSchema,
    outputSchema: CrisisDetectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
