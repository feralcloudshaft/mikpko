// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { z } from 'zod';

export const logoutInputSchema = z.object({});

export const logoutOutputSchema = z.object({
  status: z.literal('logged_out'),
});
