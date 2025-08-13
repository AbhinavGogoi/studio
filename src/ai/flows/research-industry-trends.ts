// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview An AI agent for researching industry trends.
 *
 * - researchIndustryTrends - A function that handles the industry trend research process.
 * - ResearchIndustryTrendsInput - The input type for the researchIndustryTrends function.
 * - ResearchIndustryTrendsOutput - The return type for the researchIndustryTrends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResearchIndustryTrendsInputSchema = z.object({
  industry: z.string().describe('The industry to research trends for.'),
  keywords: z.string().describe('Keywords to focus the research on.'),
});
export type ResearchIndustryTrendsInput = z.infer<
  typeof ResearchIndustryTrendsInputSchema
>;

const ResearchIndustryTrendsOutputSchema = z.object({
  trends: z.string().describe('A summary of the latest industry trends.'),
});
export type ResearchIndustryTrendsOutput = z.infer<
  typeof ResearchIndustryTrendsOutputSchema
>;

export async function researchIndustryTrends(
  input: ResearchIndustryTrendsInput
): Promise<ResearchIndustryTrendsOutput> {
  return researchIndustryTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'researchIndustryTrendsPrompt',
  input: {schema: ResearchIndustryTrendsInputSchema},
  output: {schema: ResearchIndustryTrendsOutputSchema},
  prompt: `You are an expert in researching industry trends.

  Research the latest trends in the {{{industry}}} industry, focusing on the following keywords: {{{keywords}}}.

  Provide a concise summary of the key trends.`,
});

const researchIndustryTrendsFlow = ai.defineFlow(
  {
    name: 'researchIndustryTrendsFlow',
    inputSchema: ResearchIndustryTrendsInputSchema,
    outputSchema: ResearchIndustryTrendsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
