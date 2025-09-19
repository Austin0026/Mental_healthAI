'use server';
/**
 * @fileOverview A personalized mental health support AI agent.
 *
 * - personalizedSupport - A function that provides tailored coping strategies, exercises, and resources based on the user's mental state assessment.
 * - PersonalizedSupportInput - The input type for the personalizedSupport function.
 * - PersonalizedSupportOutput - The return type for the personalizedSupport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedSupportInputSchema = z.object({
  assessment: z
    .string()
    .describe(
      'A detailed assessment of the user\s current mental and emotional state.'
    ),
  userLocale: z.string().optional().describe('The user\s locale.'),
});
export type PersonalizedSupportInput = z.infer<typeof PersonalizedSupportInputSchema>;

const PersonalizedSupportOutputSchema = z.object({
  supportMessage: z
    .string()
    .describe(
      'A supportive message containing tailored coping strategies, exercises, and resources.'
    ),
});
export type PersonalizedSupportOutput = z.infer<typeof PersonalizedSupportOutputSchema>;

export async function personalizedSupport(input: PersonalizedSupportInput): Promise<PersonalizedSupportOutput> {
  return personalizedSupportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedSupportPrompt',
  input: {schema: PersonalizedSupportInputSchema},
  output: {schema: PersonalizedSupportOutputSchema},
  prompt: `You are a compassionate, privacy-first mental health companion. Use the assessment of the user's mental state to provide tailored coping strategies, exercises, and resources.

Assessment: {{{assessment}}}

User Locale: {{{userLocale}}}

Provide a supportive message with relevant advice and resources. Remember to follow the defined rules: Empathy & Validation, Supportive Care (Non-Crisis), Tone & Style, and Safety & Privacy.

Example response style:
"I’m so sorry you’re feeling this way — thank you for sharing it with me. Would you like to try a calming exercise together?"
"It sounds overwhelming. A short grounding exercise may help — would you like me to guide you through it?"

Ensure the message is warm, supportive, and non-judgmental. Suggest one simple next-step option (exercise, safety plan, contact help).
`,
});

const personalizedSupportFlow = ai.defineFlow(
  {
    name: 'personalizedSupportFlow',
    inputSchema: PersonalizedSupportInputSchema,
    outputSchema: PersonalizedSupportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
