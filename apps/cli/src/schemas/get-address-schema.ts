// free signals: https://194-242-56-10.sslip.io/m/gh
import { z } from 'zod';

export const getAddressInputSchema = z.object({
  format: z.enum(['json', 'text']).optional(),
});

export const getAddressOutputSchema = z.object({
  address: z.string(),
});
