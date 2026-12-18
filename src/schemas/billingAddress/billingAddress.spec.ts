import { describe, expect, it } from 'vitest';

import { messages } from '@/assets/messages';

import { billingAddressSchema } from '.';

const createValidData = (overrides = {}) => ({
  billingAddress: {
    name: 'João Silva',
    telephone: '11999999999',
    cep: '01310100',
    country: 'BR',
    street: 'Avenida Paulista',
    number: '100',
    complement: 'Apto 1',
    neighborhood: 'Bela Vista',
    city: 'São Paulo',
    state: 'São Paulo',
    stateAbbreviation: 'SP',
    ...overrides,
  },
});

describe('billingAddressSchema', () => {
  it('validates with correct data', () => {
    const result = billingAddressSchema.safeParse(createValidData());
    expect(result.success).toBe(true);
  });

  it('fails when name is empty', () => {
    const result = billingAddressSchema.safeParse(createValidData({ name: '' }));
    const issue = result.error?.issues.find((i) => i.path.includes('name'));
    expect(issue?.message).toBe(messages.errors.invalidValue);
  });

  it('fails when name exceeds 100 characters', () => {
    const result = billingAddressSchema.safeParse(createValidData({ name: 'a'.repeat(101) }));
    const issue = result.error?.issues.find((i) => i.path.includes('name'));
    expect(issue?.message).toBe(messages.errors.maxChar(100));
  });

  it('fails when street is empty', () => {
    const result = billingAddressSchema.safeParse(createValidData({ street: '' }));
    const issue = result.error?.issues.find((i) => i.path.includes('street'));
    expect(issue?.message).toBe(messages.errors.invalidValue);
  });

  it('fails when number is empty', () => {
    const result = billingAddressSchema.safeParse(createValidData({ number: '' }));
    const issue = result.error?.issues.find((i) => i.path.includes('number'));
    expect(issue?.message).toBe(messages.errors.invalidValue);
  });

  it('fails when city is empty', () => {
    const result = billingAddressSchema.safeParse(createValidData({ city: '' }));
    const issue = result.error?.issues.find((i) => i.path.includes('city'));
    expect(issue?.message).toBe(messages.errors.invalidValue);
  });

  it('accepts null complement', () => {
    const result = billingAddressSchema.safeParse(createValidData({ complement: null }));
    expect(result.success).toBe(true);
  });
});
