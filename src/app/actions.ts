// @ts-nocheck
'use server';

import { detectAndDisposeTransenders } from '@/ai/flows/detect-and-dispose-transenders';

export async function runDetection(): Promise<{ disposalStatus: string; threatDetected: boolean; }> {
  try {
    // Generate a random threat level between 1 and 10
    const threatLevel = Math.floor(Math.random() * 10) + 1;
    const result = await detectAndDisposeTransenders({ threatLevel });
    return result;
  } catch (error) {
    console.error('Detection failed:', error);
    return { 
      disposalStatus: 'Error during detection process.',
      threatDetected: true // Assume threat to be safe
    };
  }
}
