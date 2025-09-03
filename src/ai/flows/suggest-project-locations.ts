

/**
 * @fileOverview An AI agent that suggests potential project locations based on user input.
 *
 * - suggestProjectLocations - A function that suggests project locations.
 * - SuggestProjectLocationsInput - The input type for the suggestProjectLocations function.
 * - SuggestProjectLocationsOutput - The return type for the suggestProjectLocations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProjectLocationsInputSchema = z.object({
  location: z
    .string()
    .describe('The location where the user wants to find project locations.'),
  projectType: z
    .string()
    .describe('The type of project to find locations for (e.g., solar farm, wind turbine park).'),
});
export type SuggestProjectLocationsInput = z.infer<
  typeof SuggestProjectLocationsInputSchema
>;

const SuggestProjectLocationsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of potential project locations.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the location suggestions.'),
});
export type SuggestProjectLocationsOutput = z.infer<
  typeof SuggestProjectLocationsOutputSchema
>;

export async function suggestProjectLocations(
  input: SuggestProjectLocationsInput
): Promise<SuggestProjectLocationsOutput> {
  return suggestProjectLocationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestProjectLocationsPrompt',
  input: {schema: SuggestProjectLocationsInputSchema},
  output: {schema: SuggestProjectLocationsOutputSchema},
  prompt: `You are an expert in renewable energy project development. A user wants to build a renewable energy project of type "{{projectType}}" in the location "{{location}}". Suggest several potential locations in the area. Include your reasoning for each suggestion.

Format your response as follows:

Suggestions:
- [Location 1] - [Reasoning]
- [Location 2] - [Reasoning]
...

Reasoning: [Overall reasoning for the suggestions.]`,
});

const suggestProjectLocationsFlow = ai.defineFlow(
  {
    name: 'suggestProjectLocationsFlow',
    inputSchema: SuggestProjectLocationsInputSchema,
    outputSchema: SuggestProjectLocationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
