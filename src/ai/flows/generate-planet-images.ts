// src/ai/flows/generate-planet-images.ts
'use server';

/**
 * @fileOverview Generates hypothetical images of a specified planet from a unique perspective.
 *
 * - generatePlanetImage - A function that takes a planet name and perspective description and returns an image data URI.
 * - GeneratePlanetImageInput - The input type for the generatePlanetImage function.
 * - GeneratePlanetImageOutput - The return type for the generatePlanetImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePlanetImageInputSchema = z.object({
  planetName: z.string().describe('The name of the planet to generate an image for.'),
  perspective: z.string().describe('A description of the desired perspective or viewpoint.'),
});
export type GeneratePlanetImageInput = z.infer<typeof GeneratePlanetImageInputSchema>;

const GeneratePlanetImageOutputSchema = z.object({
  imageDataUri: z.string().describe('The generated image of the planet as a data URI.'),
});
export type GeneratePlanetImageOutput = z.infer<typeof GeneratePlanetImageOutputSchema>;

export async function generatePlanetImage(input: GeneratePlanetImageInput): Promise<GeneratePlanetImageOutput> {
  return generatePlanetImageFlow(input);
}

const generatePlanetImagePrompt = ai.definePrompt({
  name: 'generatePlanetImagePrompt',
  input: {schema: GeneratePlanetImageInputSchema},
  output: {schema: GeneratePlanetImageOutputSchema},
  prompt: `Generate a hypothetical image of the planet {{planetName}} from the following perspective: {{perspective}}.  The image should be realistic and scientifically plausible.`,
});

const generatePlanetImageFlow = ai.defineFlow(
  {
    name: 'generatePlanetImageFlow',
    inputSchema: GeneratePlanetImageInputSchema,
    outputSchema: GeneratePlanetImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      prompt: generatePlanetImagePrompt(input).prompt,
      model: 'googleai/imagen-4.0-fast-generate-001',
    });

    return {imageDataUri: media.url!};
  }
);
