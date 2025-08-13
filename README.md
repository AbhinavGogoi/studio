# LinkedAI: AI-Powered LinkedIn Presence Management

Welcome to LinkedAI, a powerful application designed to help you automate and enhance your LinkedIn presence using the power of generative AI. This document provides an overview of the application's features, architecture, and recent UI enhancements.

## 1. Aesthetic UI and Animation Overhaul

The user interface has been revamped to provide a more modern, aesthetic, and dynamic user experience. These changes focus on a refined color palette, clean typography, and subtle animations that make the application feel more responsive and polished.

### 1.1. Modern Color Palette & Theme

We've moved to a sophisticated dark theme with a vibrant primary color for accents. The color scheme is defined using HSL variables in CSS, making it easy to theme and maintain.

**Key Colors:**
-   **Background:** A deep, dark gray for a comfortable viewing experience.
-   **Primary:** A vibrant purple, used for primary actions and highlights.
-   **Accent:** A lighter gray for secondary elements and hover states.

Here is a snippet from the global stylesheet that defines the new color theme:

**File:** `src/app/globals.css`
```css
.dark {
    --background: 220 13% 6%;
    --foreground: 0 0% 98%;
    --card: 220 13% 10%;
    --card-foreground: 0 0% 98%;
    --popover: 224 71.4% 4.1%;
    --popover-foreground: 0 0% 98%;
    --primary: 263.4 95.2% 66.3%;
    --primary-foreground: 0 0% 98%;
    --secondary: 215 27.9% 17.1%;
    --secondary-foreground: 0 0% 98%;
    --muted: 215 27.9% 17.1%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 215 27.9% 17.1%;
    --accent-foreground: 0 0% 98%;
    --border: 215 27.9% 17.1%;
    --input: 215 27.9% 17.1%;
    --ring: 263.4 95.2% 66.3%;
}
```

### 1.2. Enhanced Typography

The application now uses the "Inter" font, a clean and highly readable sans-serif font, which is loaded via Google Fonts.

**File:** `src/app/layout.tsx`
```tsx
import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "LinkedAI",
  description: "AI-powered LinkedIn presence management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
```

### 1.3. Subtle & Engaging Animations

To make the UI more dynamic, we've introduced fade-in and slide-in animations for cards and other elements upon loading. These are defined in the Tailwind CSS configuration and applied as utility classes.

**Dashboard View with Animations:**
![Dashboard Screenshot](https://placehold.co/1200x800.png?text=Dashboard+UI)
*Caption: The dashboard now features cards that slide in from the bottom, creating a smooth and engaging entry effect.*

Here's how the animations are configured and applied:

**File:** `tailwind.config.ts`
```ts
// ...
      keyframes: {
        // ...
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in-from-bottom-8': {
          '0%': {
            transform: 'translateY(32px)',
            opacity: '0'
          },
          '100%': {
            transform: 'translateY(0)',
            opacity: '1'
          }
        },
      },
      animation: {
        // ...
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'slide-in-from-bottom-8': 'slide-in-from-bottom-8 0.5s ease-out forwards',
      },
// ...
```

**Example Usage in a Component:** `src/app/page.tsx`
```tsx
// ...
<div className="space-y-6 animate-fade-in">
    // ...
    <Card className="animate-slide-in-from-bottom-8 duration-500 ease-out">
        // ...
    </Card>
    // ...
</div>
// ...
```

## 2. Core AI Functionality

LinkedAI leverages Genkit and Gemini to provide three core features to streamline your LinkedIn workflow.

### 2.1. AI Content Generation

The Content Generator allows you to create engaging posts, articles, or polls based on a topic, your profile, and industry trends.

**Content Generator UI:**
![Content Generator Modal](https://placehold.co/800x600.png?text=Content+Generator)
*Caption: The modal for the AI Content Generator, where users can input a topic and generate content.*

**Source Code:** `src/ai/flows/generate-linkedin-content.ts`
```ts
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
```

### 2.2. Profile Analysis

This feature provides AI-powered feedback on a user's LinkedIn profile, offering a summary, identifying strengths, and suggesting areas for improvement.

**Source Code:** `src/ai/flows/analyze-linkedin-profile.ts`
```ts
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
```

## 3. Key Components

The frontend is built with Next.js and React, using ShadCN for UI components. Here is an example of the `ContentGenerator` component, which integrates the AI flow with the UI.

**File:** `src/components/content/content-generator.tsx`
```tsx
"use client";

import { useState } from "react";
import { generateLinkedInContent } from "@/ai/flows/generate-linkedin-content";
import type { GenerateLinkedInContentOutput } from "@/ai/flows/generate-linkedin-content";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { BrainCircuit, Copy, Loader2, Sparkles } from "lucide-react";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { ScrollArea } from "../ui/scroll-area";
import { Textarea } from "../ui/textarea";

export function ContentGenerator() {
  const [topic, setTopic] = useState("The impact of AI on project management");
  const [contentType, setContentType] = useState("post");
  const [generatedContent, setGeneratedContent] =
    useState<GenerateLinkedInContentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    // ... (logic to call the AI flow)
  };

  const handleCopy = () => {
    // ... (logic to copy text to clipboard)
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full">
          <BrainCircuit className="mr-2 h-4 w-4" /> Create Content
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>AI Content Generator</DialogTitle>
          <DialogDescription>
            Generate engaging LinkedIn content based on a topic and content
            type.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          {/* ... (Input fields for topic and content type) ... */}
          
          {generatedContent && (
            <div className="space-y-2 pt-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">Generated Content:</h3>
                <Button variant="ghost" size="icon" onClick={handleCopy}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <ScrollArea className="h-96 rounded-md border bg-secondary p-4">
                <Textarea
                    readOnly
                    value={generatedContent.content}
                    className="h-full w-full resize-none border-0 bg-transparent focus-visible:ring-0"
                />
              </ScrollArea>
            </div>
          )}
          
          {/* ... (Loading and initial states) ... */}
        </div>
        <DialogFooter>
          <Button
            onClick={handleGenerate}
            disabled={isLoading}
            className="bg-accent hover:bg-accent/90"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Generate
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```
***
This README provides a snapshot of the application's current state, highlighting the synergy between a thoughtful UI/UX design and powerful backend AI capabilities.
