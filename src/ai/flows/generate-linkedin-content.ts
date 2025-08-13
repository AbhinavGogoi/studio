'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating engaging LinkedIn content based on user profiles and industry trends.
 *
 * - generateLinkedInContent - A function that orchestrates the content generation process.
 * - GenerateLinkedInContentInput - The input type for the generateLinkedInContent function.
 * - GenerateLinkedInContentOutput - The return type for the generateLinkedInContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLinkedInContentInputSchema = z.object({
  userProfile: z
    .string()
    .describe('The user LinkedIn profile data as text.'),
  industryTrends: z
    .string()
    .describe('The relevant industry trends as text.'),
  brandVoice: z
    .string()
    .optional()
    .describe('The desired brand voice for the generated content.'),
  contentType: z
    .enum(['post', 'article', 'poll'])
    .describe('The type of content to generate.'),
});
export type GenerateLinkedInContentInput = z.infer<
  typeof GenerateLinkedInContentInputSchema
>;

const GenerateLinkedInContentOutputSchema = z.object({
  content: z.string().describe('The generated LinkedIn content.'),
});
export type GenerateLinkedInContentOutput = z.infer<
  typeof GenerateLinkedInContentOutputSchema
>;

export async function generateLinkedInContent(
  input: GenerateLinkedInContentInput
): Promise<GenerateLinkedInContentOutput> {
  return generateLinkedInContentFlow(input);
}

const generateLinkedInContentPrompt = ai.definePrompt({
  name: 'generateLinkedInContentPrompt',
  input: {schema: GenerateLinkedInContentInputSchema},
  output: {schema: GenerateLinkedInContentOutputSchema},
  prompt: `You are a social media expert specializing in creating engaging LinkedIn content.

  Based on the user's profile and current industry trends, generate engaging content for LinkedIn.
  Consider the desired brand voice when generating the content.
  The content type is: {{{contentType}}}

  User Profile:
  {{userProfile}}

  Industry Trends:
  {{industryTrends}}

  Brand Voice (if provided):
  {{#if brandVoice}}
  {{brandVoice}}
  {{else}}
The brand voice should be professional and informative.
  {{/if}}
  `,
});

const generateLinkedInContentFlow = ai.defineFlow(
  {
    name: 'generateLinkedInContentFlow',
    inputSchema: GenerateLinkedInContentInputSchema,
    outputSchema: GenerateLinkedInContentOutputSchema,
  },
  async input => {
    const {output} = await generateLinkedInContentPrompt(input);
    return output!;
  }
);
