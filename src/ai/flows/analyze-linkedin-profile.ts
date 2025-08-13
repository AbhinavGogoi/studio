'use server';

/**
 * @fileOverview LinkedIn profile analysis AI agent.
 *
 * - analyzeLinkedInProfile - A function that handles the LinkedIn profile analysis process.
 * - AnalyzeLinkedInProfileInput - The input type for the analyzeLinkedInProfile function.
 * - AnalyzeLinkedInProfileOutput - The return type for the analyzeLinkedInProfile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeLinkedInProfileInputSchema = z.object({
  profileText: z
    .string()
    .describe("The text content of the user's LinkedIn profile."),
});
export type AnalyzeLinkedInProfileInput = z.infer<typeof AnalyzeLinkedInProfileInputSchema>;

const AnalyzeLinkedInProfileOutputSchema = z.object({
  summary: z.string().describe('A summary of the LinkedIn profile.'),
  areasForImprovement: z
    .array(z.string())
    .describe('Specific areas for improvement in the profile.'),
  strengths: z.array(z.string()).describe('Strengths of the profile.'),
});
export type AnalyzeLinkedInProfileOutput = z.infer<typeof AnalyzeLinkedInProfileOutputSchema>;

export async function analyzeLinkedInProfile(
  input: AnalyzeLinkedInProfileInput
): Promise<AnalyzeLinkedInProfileOutput> {
  return analyzeLinkedInProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeLinkedInProfilePrompt',
  input: {schema: AnalyzeLinkedInProfileInputSchema},
  output: {schema: AnalyzeLinkedInProfileOutputSchema},
  prompt: `You are a career coach specializing in LinkedIn profile optimization.

  Analyze the provided LinkedIn profile text and provide a summary, identify key strengths,
  and suggest specific areas for improvement.

  Profile Text: {{{profileText}}}
  \n  Format the output as a JSON object. Make sure areasForImprovement and strengths are arrays of strings.
  `,
});

const analyzeLinkedInProfileFlow = ai.defineFlow(
  {
    name: 'analyzeLinkedInProfileFlow',
    inputSchema: AnalyzeLinkedInProfileInputSchema,
    outputSchema: AnalyzeLinkedInProfileOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
