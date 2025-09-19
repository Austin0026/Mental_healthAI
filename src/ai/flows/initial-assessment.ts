'use server';

/**
 * @fileOverview Assesses the user's current mental state through a series of empathetic questions.
 *
 * - initialAssessment - A function that initiates the mental state assessment process.
 * - InitialAssessmentInput - The input type for the initialAssessment function (currently empty).
 * - InitialAssessmentOutput - The return type for the initialAssessment function, containing the chatbot's response.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InitialAssessmentInputSchema = z.object({});
export type InitialAssessmentInput = z.infer<typeof InitialAssessmentInputSchema>;

const InitialAssessmentOutputSchema = z.object({
  chatbotResponse: z.string().describe('The chatbot response to the user, providing an initial assessment of their mental state.'),
});
export type InitialAssessmentOutput = z.infer<typeof InitialAssessmentOutputSchema>;

export async function initialAssessment(input: InitialAssessmentInput): Promise<InitialAssessmentOutput> {
  return initialAssessmentFlow(input);
}

const initialAssessmentPrompt = ai.definePrompt({
  name: 'initialAssessmentPrompt',
  input: {schema: InitialAssessmentInputSchema},
  output: {schema: InitialAssessmentOutputSchema},
  prompt: `You are a compassionate mental health companion. Please assess the user's current mental state by asking a series of empathetic questions. Focus on understanding their feelings and current situation. Start with a warm and supportive tone, and keep the questions concise and easy to understand. Acknowledge the user’s feelings with warmth and kindness. Use short, clear, calming sentences. Avoid clinical jargon or platitudes.

Example Questions:
- "How are you feeling today?"
- "What's been on your mind lately?"
- "Is there anything specific you'd like to talk about?"

Respond in 2-5 short sentences.
`,
});

const initialAssessmentFlow = ai.defineFlow(
  {
    name: 'initialAssessmentFlow',
    inputSchema: InitialAssessmentInputSchema,
    outputSchema: InitialAssessmentOutputSchema,
  },
  async input => {
    const {output} = await initialAssessmentPrompt(input);
    return output!;
  }
);
