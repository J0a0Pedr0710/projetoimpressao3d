import { describe, expect, it, vi } from 'vitest';

import { getCepLength } from '.';

vi.mock('@/constants/countries', () => ({
  countries: [
    { short: 'BR', cepLength: 10 },
    { short: 'US', cepLength: 5 },
    { short: 'ZZ' },
  ],
}));

describe('getCepLength', () => {
  it('returns the cepLength for a known country', () => {
    expect(getCepLength('BR')).toBe(10);
    expect(getCepLength('US')).toBe(5);
  });

  it('returns the default length when country has no cepLength defined', () => {
    expect(getCepLength('ZZ')).toBe(30);
  });

  it('returns the default length when country is not found', () => {
    expect(getCepLength('XX')).toBe(30);
  });

  it('returns the default length when no country is provided', () => {
    expect(getCepLength()).toBe(30);
  });
});
