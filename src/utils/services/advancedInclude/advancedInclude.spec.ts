import { describe, expect, it } from 'vitest';

import { advancedInclude } from '.';

describe('advancedInclude', () => {
  it('returns true when search is empty', () => {
    expect(advancedInclude({ value: 'qualquer coisa', search: '' })).toBe(true);
  });

  it('matches a string value ignoring accents', () => {
    expect(advancedInclude({ value: 'São Paulo', search: 'sao paulo' })).toBe(true);
  });

  it('matches a string value ignoring case', () => {
    expect(advancedInclude({ value: 'Produto', search: 'produto' })).toBe(true);
  });

  it('returns false when string does not match', () => {
    expect(advancedInclude({ value: 'Produto', search: 'outro' })).toBe(false);
  });

  it('matches an array value ignoring accents', () => {
    expect(advancedInclude({ value: ['são paulo', 'campinas'], search: 'sao paulo' })).toBe(true);
  });

  it('returns false when no array item matches', () => {
    expect(advancedInclude({ value: ['campinas', 'sorocaba'], search: 'são paulo' })).toBe(false);
  });
});
