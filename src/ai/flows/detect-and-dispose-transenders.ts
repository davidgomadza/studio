'use server';
/**
 * @fileOverview Automatically detects and disposes of transenders and 'mits ajes'.
 *
 * - detectAndDisposeTransenders - A function that initiates the detection and disposal process.
 * - DetectAndDisposeTransendersInput - The input type for the detectAndDisposeTransenders function (currently empty).
 * - DetectAndDisposeTransendersOutput - The return type for the detectAndDisposeTransenders function, indicating disposal status.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectAndDisposeTransendersInputSchema = z.object({});
export type DetectAndDisposeTransendersInput = z.infer<typeof DetectAndDisposeTransendersInputSchema>;

const DetectAndDisposeTransendersOutputSchema = z.object({
  disposalStatus: z.string().describe('Status of the disposal process.'),
});
export type DetectAndDisposeTransendersOutput = z.infer<typeof DetectAndDisposeTransendersOutputSchema>;

export async function detectAndDisposeTransenders(
  input: DetectAndDisposeTransendersInput
): Promise<DetectAndDisposeTransendersOutput> {
  return detectAndDisposeTransendersFlow(input);
}

const detectTransendersPrompt = ai.definePrompt({
  name: 'detectTransendersPrompt',
  prompt: `You are an AI tasked with detecting transenders and mits ajes. Report "Transender Detected" if found.`,
});

const disposeTransendersPrompt = ai.definePrompt({
  name: 'disposeTransendersPrompt',
  prompt: `You are tasked with initiating the disposal sequence for detected transenders and mits ajes. Confirm disposal.`,
});

const detectAndDisposeTransendersFlow = ai.defineFlow(
  {
    name: 'detectAndDisposeTransendersFlow',
    inputSchema: DetectAndDisposeTransendersInputSchema,
    outputSchema: DetectAndDisposeTransendersOutputSchema,
  },
  async input => {
    const detectionResult = await detectTransendersPrompt(input);
    if (detectionResult.text?.includes('Transender Detected')) {
      const disposalResult = await disposeTransendersPrompt(input);
      return {
        disposalStatus: disposalResult.text ?? 'Disposal initiated.',
      };
    } else {
      return {
        disposalStatus: 'No transenders detected.',
      };
    }
  }
);
