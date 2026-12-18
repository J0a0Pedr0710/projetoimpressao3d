import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { messages } from '@/assets/messages';

const { invalidValue } = messages.error;

export const productSchema = z.object({
  name: z.string().trim().min(1, { message: invalidValue }),
  description: z.string().trim().min(1, { message: invalidValue }),
  price: z.string().trim().min(1, { message: invalidValue }),
  active: z.boolean(),
});

const resolver = zodResolver(productSchema);
export type IProductFormData = z.infer<typeof productSchema>;

export const productFormSchema = { resolver };
