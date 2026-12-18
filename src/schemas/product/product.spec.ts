import { describe, expect, it } from 'vitest';

import { messages } from '@/assets/messages';

import { parseShippingMeasure, productSchema } from '.';

const createValidData = (overrides = {}) => ({
  name: 'Produto 3D',
  description: 'Descrição do produto',
  price: '49.90',
  active: true,
  weight: '0.3',
  width: '10',
  height: '15',
  length: '10',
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
    expect(issue?.message).toBe(messages.errors.invalidValue);
  });

  it('fails when description is empty', () => {
    const result = productSchema.safeParse(createValidData({ description: '' }));
    const issue = result.error?.issues.find((i) => i.path.includes('description'));
    expect(issue?.message).toBe(messages.errors.invalidValue);
  });

  it('fails when price is empty', () => {
    const result = productSchema.safeParse(createValidData({ price: '' }));
    const issue = result.error?.issues.find((i) => i.path.includes('price'));
    expect(issue?.message).toBe(messages.errors.invalidValue);
  });

  it('trims whitespace from name and description', () => {
    const result = productSchema.safeParse(createValidData({ name: '  ', description: '  ' }));
    expect(result.success).toBe(false);
  });

  it('accepts empty shipping measures (not informed yet)', () => {
    const result = productSchema.safeParse(
      createValidData({ weight: '', width: '', height: '', length: '' }),
    );
    expect(result.success).toBe(true);
  });
});

describe('parseShippingMeasure', () => {
  it('parses decimals with comma or dot', () => {
    expect(parseShippingMeasure('0,35')).toBe(0.35);
    expect(parseShippingMeasure('12.5')).toBe(12.5);
  });

  it('returns null when empty and NaN for invalid or non-positive values', () => {
    expect(parseShippingMeasure('')).toBeNull();
    expect(parseShippingMeasure('abc')).toBeNaN();
    expect(parseShippingMeasure('0')).toBeNaN();
    expect(parseShippingMeasure('-1')).toBeNaN();
  });
});
