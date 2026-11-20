import { describe, expect, it } from 'vitest';

import { isBrazil } from '.';

describe('isBrazil', () => {
  it('returns true when country is BR', () => {
    expect(isBrazil('BR')).toBe(true);
  });

  it('returns false for other country codes', () => {
    expect(isBrazil('US')).toBe(false);
    expect(isBrazil('PT')).toBe(false);
  });

  it('returns false when country is undefined', () => {
    expect(isBrazil(undefined)).toBe(false);
  });

  it('returns false when country is null', () => {
    expect(isBrazil(null)).toBe(false);
  });
});
