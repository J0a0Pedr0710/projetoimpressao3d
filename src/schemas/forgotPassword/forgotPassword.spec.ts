import { describe, expect, it } from 'vitest';

import { messages } from '@/assets/messages';

import { PasswordSchema, schema } from '.';

describe('forgotPassword schemas', () => {
  it('accepts a valid e-mail and rejects an invalid one', () => {
    expect(schema.safeParse({ email: 'joao@email.com' }).success).toBe(true);
    const result = schema.safeParse({ email: 'invalid' });
    expect(result.error?.issues[0].message).toBe(messages.errors.invalidMail);
  });

  it('accepts matching strong passwords', () => {
    expect(
      PasswordSchema.safeParse({ newPassword: 'Senha@123', confirmPassword: 'Senha@123' }).success,
    ).toBe(true);
  });

  it('rejects weak passwords', () => {
    const result = PasswordSchema.safeParse({ newPassword: 'senha', confirmPassword: 'senha' });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe(messages.errors.passValidationErrorMessage);
  });

  it('rejects when the confirmation does not match, on the confirmPassword field', () => {
    const result = PasswordSchema.safeParse({
      newPassword: 'Senha@123',
      confirmPassword: 'Senha@124',
    });
    const issue = result.error?.issues.find((i) => i.path.includes('confirmPassword'));
    expect(issue?.message).toBe(messages.errors.passwordsDoNotMatch);
  });
});
