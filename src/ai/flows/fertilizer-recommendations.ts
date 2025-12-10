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
    .describe('Riwayat pembelian pelanggan, sebagai string JSON.'),
  browsingHistory: z
    .string()
    .describe('Riwayat penjelajahan pelanggan, sebagai string JSON.'),
});

export type PersonalizedFertilizerRecommendationsInput = z.infer<
  typeof PersonalizedFertilizerRecommendationsInputSchema
>;

const PersonalizedFertilizerRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('Rekomendasi pupuk yang dipersonalisasi, sebagai string JSON.'),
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
  prompt: `Anda adalah seorang ahli dalam rekomendasi pupuk.

  Berdasarkan riwayat pembelian dan riwayat penjelajahan pelanggan, berikan rekomendasi pupuk yang dipersonalisasi.

  Riwayat Pembelian: {{{purchaseHistory}}}
  Riwayat Penjelajahan: {{{browsingHistory}}}

  Kembalikan rekomendasi sebagai string JSON.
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
