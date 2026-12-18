import { z } from 'zod';

export const envSchema = z.object({
  APP_ENV: z.string().optional(),
  API_PROJECT3DSERVER: z.string().min(1),
  WHATSAPP_NUMBER: z.string().min(1),
  MP_PUBLIC_KEY: z.string().min(1),
});
