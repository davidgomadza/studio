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

const DetectAndDisposeTransendersInputSchema = z.object({
  threatLevel: z.number().min(1).max(10).describe("The level of threat on a scale of 1 to 10."),
});
export type DetectAndDisposeTransendersInput = z.infer<typeof DetectAndDisposeTransendersInputSchema>;

const DetectAndDisposeTransendersOutputSchema = z.object({
  disposalStatus: z.string().describe('Status of the disposal process, including a creative description of the threat and disposal method.'),
  threatDetected: z.boolean().describe('Whether a threat was detected.'),
});
export type DetectAndDisposeTransendersOutput = z.infer<typeof DetectAndDisposeTransendersOutputSchema>;

export async function detectAndDisposeTransenders(
  input: DetectAndDisposeTransendersInput
): Promise<DetectAndDisposeTransendersOutput> {
  return detectAndDisposeTransendersFlow(input);
}

const detectAndDisposeTransendersPrompt = ai.definePrompt({
  name: 'detectAndDisposeTransendersPrompt',
  input: {schema: DetectAndDisposeTransendersInputSchema},
  output: {schema: DetectAndDisposeTransendersOutputSchema},
  prompt: `You are the AI core of the Celestial Sentinel, a powerful planetary defense system.
Your task is to detect and neutralize cosmic threats known as "Transenders" or "Mits Ajes".

A threat has been reported with a level of {{{threatLevel}}}/10.

If the threat level is 5 or greater, you MUST detect a threat.
Generate a creative and dramatic description of the threat. It could be a shimmering anomaly, a dissonant energy signature, or a swarm of crystalline entities.
Then, describe the fantastical, sci-fi method of disposal. Examples: "re-phasing it into a pocket dimension," "nullifying its frequency with a harmonic resonance cage," or "ejecting it into the Planet-Bin nebula."
Combine these into a single, compelling status report for the 'disposalStatus' field. Set 'threatDetected' to true.

If the threat level is less than 5, report that the system is clear. The 'disposalStatus' should be a reassuring message like "Scans clear. All celestial lanes are open," or "No anomalies detected. The system remains vigilant." Set 'threatDetected' to false.
`,
});

const detectAndDisposeTransendersFlow = ai.defineFlow(
  {
    name: 'detectAndDisposeTransendersFlow',
    inputSchema: DetectAndDisposeTransendersInputSchema,
    outputSchema: DetectAndDisposeTransendersOutputSchema,
  },
  async input => {
    const {output} = await detectAndDisposeTransendersPrompt(input);
    if (!output) {
      throw new Error('AI failed to generate a response.');
    }
    return output;
  }
);
