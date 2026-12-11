import { describe, expect, it } from 'vitest';

import { getSpace } from '.';

const allFalse = {
  isScreenXxs: false,
  isScreenXs: false,
  isScreenSm: false,
  isScreenMd: false,
  isScreenLg: false,
  isScreenXl: false,
  isScreenXl2: false,
};

describe('getSpace', () => {
  it('returns 1 when spacing is undefined', () => {
    expect(getSpace({ ...allFalse, spacing: undefined })).toBe(1);
  });

  it('returns base spacing when no breakpoint matches', () => {
    expect(getSpace({ ...allFalse, spacing: { base: 4 } })).toBe(4);
  });

  it('returns 1 when no breakpoint matches and base is not defined', () => {
    expect(getSpace({ ...allFalse, spacing: {} })).toBe(1);
  });

  it('returns xl2 spacing when isScreenXl2 is true', () => {
    expect(getSpace({ ...allFalse, isScreenXl2: true, spacing: { xl2: 8, base: 2 } })).toBe(8);
  });

  it('returns md spacing when isScreenMd is true', () => {
    expect(getSpace({ ...allFalse, isScreenMd: true, spacing: { md: 3, base: 1 } })).toBe(3);
  });
});
