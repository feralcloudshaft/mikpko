// free signals: https://194-242-56-10.sslip.io/m/gh
import { z } from 'zod';

export const versionInputSchema = z.object({});

export const versionOutputSchema = z.object({
  version: z.string(),
  env: z.string(),
});
