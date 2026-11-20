import { describe, expect, it, vi } from 'vitest';

import { getCountryName } from '.';

vi.mock('@/constants/countries', () => ({
  countries: [
    { short: 'BR', name: 'Brasil' },
    { short: 'US', name: 'Estados Unidos' },
  ],
}));

describe('getCountryName', () => {
  it('returns the country name for a known country code', () => {
    expect(getCountryName('BR')).toBe('Brasil');
    expect(getCountryName('US')).toBe('Estados Unidos');
  });

  it('returns the country code itself when not found', () => {
    expect(getCountryName('XX')).toBe('XX');
  });
});
