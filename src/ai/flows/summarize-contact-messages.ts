
/**
 * @fileOverview Summarizes user messages from the contact form.
 *
 * - summarizeContactMessage - A function that summarizes the contact message.
 * - SummarizeContactMessageInput - The input type for the summarizeContactMessage function.
 * - SummarizeContactMessageOutput - The return type for the summarizeContactMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeContactMessageInputSchema = z.object({
  message: z.string().describe('The message from the contact form.'),
});
export type SummarizeContactMessageInput = z.infer<typeof SummarizeContactMessageInputSchema>;

const SummarizeContactMessageOutputSchema = z.object({
  summary: z.string().describe('A summary of the message.'),
});
export type SummarizeContactMessageOutput = z.infer<typeof SummarizeContactMessageOutputSchema>;

export async function summarizeContactMessage(
  input: SummarizeContactMessageInput
): Promise<SummarizeContactMessageOutput> {
  return summarizeContactMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeContactMessagePrompt',
  input: {schema: SummarizeContactMessageInputSchema},
  output: {schema: SummarizeContactMessageOutputSchema},
  prompt: `Summarize the following message from the contact form:\n\n{{message}}`,
});

const summarizeContactMessageFlow = ai.defineFlow(
  {
    name: 'summarizeContactMessageFlow',
    inputSchema: SummarizeContactMessageInputSchema,
    outputSchema: SummarizeContactMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
