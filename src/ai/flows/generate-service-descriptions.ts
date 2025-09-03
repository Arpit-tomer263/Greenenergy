

/**
 * @fileOverview Generates service descriptions using GenAI based on keywords.
 *
 * - generateServiceDescriptions - A function that generates service descriptions.
 * - GenerateServiceDescriptionsInput - The input type for the generateServiceDescriptions function.
 * - GenerateServiceDescriptionsOutput - The return type for the generateServiceDescriptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateServiceDescriptionsInputSchema = z.object({
  keywords: z.string().describe('Keywords describing the service.'),
});

export type GenerateServiceDescriptionsInput = z.infer<
  typeof GenerateServiceDescriptionsInputSchema
>;

const GenerateServiceDescriptionsOutputSchema = z.object({
  description: z.string().describe('The generated service description.'),
});

export type GenerateServiceDescriptionsOutput = z.infer<
  typeof GenerateServiceDescriptionsOutputSchema
>;

export async function generateServiceDescriptions(
  input: GenerateServiceDescriptionsInput
): Promise<GenerateServiceDescriptionsOutput> {
  return generateServiceDescriptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateServiceDescriptionsPrompt',
  input: {schema: GenerateServiceDescriptionsInputSchema},
  output: {schema: GenerateServiceDescriptionsOutputSchema},
  prompt: `You are an expert marketing copywriter specializing in renewable energy. Based on the provided keywords, generate a compelling and concise service description.

Keywords: {{{keywords}}}

Service Description:`,
});

const generateServiceDescriptionsFlow = ai.defineFlow(
  {
    name: 'generateServiceDescriptionsFlow',
    inputSchema: GenerateServiceDescriptionsInputSchema,
    outputSchema: GenerateServiceDescriptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
