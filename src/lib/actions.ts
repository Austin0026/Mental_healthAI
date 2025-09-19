'use server';

import { initialAssessment } from '@/ai/flows/initial-assessment';
import { crisisDetection } from '@/ai/flows/crisis-detection';
import { personalizedSupport } from '@/ai/flows/personalized-support';
import { generateSafetyPlan, type SafetyPlanInput } from '@/ai/flows/safety-plan-generation';
import { EMERGENCY_NUMBER, LOCAL_CRIS_LINE, USER_LOCALE } from './constants';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

export async function getInitialAssessmentAction() {
  const result = await initialAssessment({});
  return result.chatbotResponse;
}

export async function getAiResponseAction(message: string) {
  const crisisCheck = await crisisDetection({
    message,
    emergencyNumber: EMERGENCY_NUMBER,
    localCrisisLine: LOCAL_CRIS_LINE,
  });

  if (crisisCheck.isCrisis) {
    return crisisCheck.response;
  }

  const support = await personalizedSupport({
    assessment: message,
    userLocale: USER_LOCALE,
  });

  return support.supportMessage;
}

const safetyPlanSchema = z.object({
  copingStrategies: z.string().min(1, 'Please provide at least one coping strategy.'),
  trustedIndividuals: z.string().min(1, 'Please list at least one trusted individual.'),
  localResources: z.string().min(1, 'Please list at least one local resource.'),
});

export async function generateSafetyPlanAction(
  prevState: {
    message: string;
    plan: string | null;
  },
  formData: FormData
) {
  const validatedFields = safetyPlanSchema.safeParse({
    copingStrategies: formData.get('copingStrategies'),
    trustedIndividuals: formData.get('trustedIndividuals'),
    localResources: formData.get('localResources'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors[Object.keys(validatedFields.error.flatten().fieldErrors)[0] as any][0] || 'Invalid input.',
      plan: null
    };
  }

  try {
    const input: SafetyPlanInput = {
      ...validatedFields.data,
      emergencyNumber: EMERGENCY_NUMBER,
      localCrisisLine: LOCAL_CRIS_LINE,
      userLocale: USER_LOCALE,
    };
    const result = await generateSafetyPlan(input);
    revalidatePath('/safety-plan');
    return { message: 'success', plan: result.safetyPlan };
  } catch (error) {
    return {
      message: 'Failed to generate safety plan. Please try again later.',
      plan: null
    };
  }
}
