'use server';

/**
 * @fileOverview Provides personalized fertilizer recommendations based on customer purchase history and browsing history.
 *
 * - getPersonalizedFertilizerRecommendations - A function that returns personalized fertilizer recommendations.
 * - PersonalizedFertilizerRecommendationsInput - The input type for the getPersonalizedFertilizerRecommendations function.
 * - PersonalizedFertilizerRecommendationsOutput - The return type for the getPersonalizedFertilizerRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedFertilizerRecommendationsInputSchema = z.object({
  purchaseHistory: z
    .string()
    .describe('The customer purchase history, as a JSON string.'),
  browsingHistory: z
    .string()
    .describe('The customer browsing history, as a JSON string.'),
});

export type PersonalizedFertilizerRecommendationsInput = z.infer<
  typeof PersonalizedFertilizerRecommendationsInputSchema
>;

const PersonalizedFertilizerRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('Personalized fertilizer recommendations, as a JSON string.'),
});

export type PersonalizedFertilizerRecommendationsOutput = z.infer<
  typeof PersonalizedFertilizerRecommendationsOutputSchema
>;

export async function getPersonalizedFertilizerRecommendations(
  input: PersonalizedFertilizerRecommendationsInput
): Promise<PersonalizedFertilizerRecommendationsOutput> {
  return personalizedFertilizerRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedFertilizerRecommendationsPrompt',
  input: {schema: PersonalizedFertilizerRecommendationsInputSchema},
  output: {schema: PersonalizedFertilizerRecommendationsOutputSchema},
  prompt: `You are an expert in fertilizer recommendations.

  Based on the customer's purchase history and browsing history, provide personalized fertilizer recommendations.

  Purchase History: {{{purchaseHistory}}}
  Browsing History: {{{browsingHistory}}}

  Return the recommendations as a JSON string.
  `,
});

const personalizedFertilizerRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedFertilizerRecommendationsFlow',
    inputSchema: PersonalizedFertilizerRecommendationsInputSchema,
    outputSchema: PersonalizedFertilizerRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
