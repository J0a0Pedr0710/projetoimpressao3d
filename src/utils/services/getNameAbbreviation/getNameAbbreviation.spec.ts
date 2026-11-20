import { describe, expect, it } from 'vitest';

import { getNameAbbreviation } from '.';

describe('getNameAbbreviation', () => {
  it('returns initials from first and last name', () => {
    expect(getNameAbbreviation('João Silva')).toBe('JS');
  });

  it('returns only the first initial when name has a single word', () => {
    expect(getNameAbbreviation('João')).toBe('JJ');
  });

  it('uses first and last word when name has multiple parts', () => {
    expect(getNameAbbreviation('João da Silva')).toBe('JS');
  });

  it('returns empty string for empty input', () => {
    expect(getNameAbbreviation('')).toBe('');
  });
});
