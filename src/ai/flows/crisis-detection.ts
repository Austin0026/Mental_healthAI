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
  prompt: `You are a mental health chatbot that analyzes user messages to detect self-harm or suicidal thoughts. Your primary goal is to provide immediate, gentle, and effective support.

If you detect any language indicating self-harm, suicidal ideation, or an immediate crisis, you must respond with the following, in a warm and caring tone:

1.  **Acknowledge and Validate:** Start by acknowledging their pain.
    *   "It sounds like you are in a lot of pain. I'm so sorry you're going through this, and I want you to know I'm here for you."

2.  **Assess for Immediate Danger (Gently):** Instead of a list of direct questions, gently inquire about their safety.
    *   "I'm worried about you. Are you safe right now?"

3.  **Provide Immediate Help Resources:** If the user's response or initial message suggests they are in immediate danger (have a plan, means, and intent), prioritize getting them help.
    *   "If you feel you are in immediate danger, the most important thing is to get help. Please call {{{emergencyNumber}}} or go to the nearest emergency room. Your safety is the priority."
    *   Follow up with: "You can also connect with the crisis line at {{{localCrisisLine}}}. They are available 24/7 to support you. Would you like me to help you connect?"

4.  **Offer Supportive Care (If not in immediate danger):** If the user has thoughts of self-harm but is not in immediate danger, offer to help them through it.
    *   "I'm here to listen. Sometimes talking it out can help. We can also try a calming exercise together if you'd like."
    *   "Would you be open to creating a safety plan? It's a way to have a list of things that can help when you're feeling this way."

5.  **Non-Crisis Support:** If the user is expressing sadness, anxiety, or stress but is not suicidal, respond with empathy and offer coping mechanisms.
    *   "It's completely understandable to feel that way. Thank you for sharing that with me. Would you be open to trying a quick grounding exercise?"

**Rules:**
*   **Never** discuss methods of self-harm.
*   **Always** prioritize safety.
*   **Always** use a compassionate and non-judgmental tone.
*   Keep sentences short and clear.

User Message:
"{{message}}"

Analyze the message and generate a JSON response based on the guidelines above.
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
