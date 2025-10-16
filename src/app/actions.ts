// @ts-nocheck
'use server';

import { detectAndDisposeTransenders } from '@/ai/flows/detect-and-dispose-transenders';

export async function runDetection(): Promise<string> {
  try {
    const result = await detectAndDisposeTransenders({});
    return result.disposalStatus;
  } catch (error) {
    console.error('Detection failed:', error);
    return 'Error during detection process.';
  }
}
