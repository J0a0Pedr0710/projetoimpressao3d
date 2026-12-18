import { zodResolver } from '@hookform/resolvers/zod';
import z from 'zod';

import { messages } from '@/assets/messages';
import { emptySignIn } from '@/constants/emptyValues';
import type { ISignIn } from '@/types/props';

const { mailRequired, passwordRequired } = messages.errors;

export const schema = z.object({
  email: z.email({ message: mailRequired }),
  password: z.string().min(1, { message: passwordRequired }),
});

const defaultValues: ISignIn = emptySignIn;

const resolver = zodResolver(schema);

export const signInSchema = {
  defaultValues,
  resolver,
};
