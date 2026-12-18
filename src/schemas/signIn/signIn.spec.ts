import { describe, expect, it } from 'vitest';

import { messages } from '@/assets/messages';

import { schema } from '.';

describe('signInSchema', () => {
  it('accepts e-mail and password', () => {
    expect(schema.safeParse({ email: 'joao@email.com', password: 'x' }).success).toBe(true);
  });

  it('requires a valid e-mail', () => {
    const result = schema.safeParse({ email: 'invalid', password: 'x' });
    const issue = result.error?.issues.find((i) => i.path.includes('email'));
    expect(issue?.message).toBe(messages.errors.mailRequired);
  });

  it('requires the password', () => {
    const result = schema.safeParse({ email: 'joao@email.com', password: '' });
    const issue = result.error?.issues.find((i) => i.path.includes('password'));
    expect(issue?.message).toBe(messages.errors.passwordRequired);
  });
});
