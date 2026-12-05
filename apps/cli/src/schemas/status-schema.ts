// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { z } from 'zod';

export const statusInputSchema = z.object({});

export const statusOutputSchema = z.object({
  status: z.literal('connected'),
  env: z.string(),
  latency_ms: z.number().optional(),
  note: z.string().optional(),
});
