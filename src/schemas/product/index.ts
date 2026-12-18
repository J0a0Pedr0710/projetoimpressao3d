import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { messages } from '@/assets/messages';

const { invalidValue } = messages.errors;

export const productSchema = z.object({
  name: z.string().trim().min(1, { message: invalidValue }),
  description: z.string().trim().min(1, { message: invalidValue }),
  price: z.string().trim().min(1, { message: invalidValue }),
  active: z.boolean(),
  weight: z.string().trim(),
  width: z.string().trim(),
  height: z.string().trim(),
  length: z.string().trim(),
});

export const parseShippingMeasure = (value: string): number | null => {
  if (!value) return null;
  const parsed = Number(value.replace(',', '.'));
  return Number.isFinite(parsed) && parsed > 0 && parsed <= 1000 ? parsed : Number.NaN;
};

const resolver = zodResolver(productSchema);
export type IProductFormData = z.infer<typeof productSchema>;

export const productFormSchema = { resolver };
