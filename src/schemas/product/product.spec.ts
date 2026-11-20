import { describe, expect, it } from 'vitest';

import { messages } from '@/assets/messages';

import { productSchema } from '.';

const createValidData = (overrides = {}) => ({
  name: 'Produto 3D',
  description: 'Descrição do produto',
  price: '49.90',
  active: true,
  ...overrides,
});

describe('productSchema', () => {
  it('validates with correct data', () => {
    const result = productSchema.safeParse(createValidData());
    expect(result.success).toBe(true);
  });

  it('fails when name is empty', () => {
    const result = productSchema.safeParse(createValidData({ name: '' }));
    const issue = result.error?.issues.find((i) => i.path.includes('name'));
    expect(issue?.message).toBe(messages.error.invalidValue);
  });

  it('fails when description is empty', () => {
    const result = productSchema.safeParse(createValidData({ description: '' }));
    const issue = result.error?.issues.find((i) => i.path.includes('description'));
    expect(issue?.message).toBe(messages.error.invalidValue);
  });

  it('fails when price is empty', () => {
    const result = productSchema.safeParse(createValidData({ price: '' }));
    const issue = result.error?.issues.find((i) => i.path.includes('price'));
    expect(issue?.message).toBe(messages.error.invalidValue);
  });

  it('trims whitespace from name and description', () => {
    const result = productSchema.safeParse(createValidData({ name: '  ', description: '  ' }));
    expect(result.success).toBe(false);
  });
});
