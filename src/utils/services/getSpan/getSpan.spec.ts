import { describe, expect, it } from 'vitest';

import { getSpan } from '.';

const allFalse = {
  isScreenXxs: false,
  isScreenXs: false,
  isScreenSm: false,
  isScreenMd: false,
  isScreenLg: false,
  isScreenXl: false,
  isScreenXl2: false,
};

describe('getSpan', () => {
  it('returns 1 when span is undefined', () => {
    expect(getSpan({ ...allFalse, span: undefined })).toBe(1);
  });

  it('returns base span when no breakpoint matches', () => {
    expect(getSpan({ ...allFalse, span: { base: 6 } })).toBe(6);
  });

  it('returns 1 when no breakpoint matches and base is not defined', () => {
    expect(getSpan({ ...allFalse, span: {} })).toBe(1);
  });

  it('returns xl2 span when isScreenXl2 is true', () => {
    expect(getSpan({ ...allFalse, isScreenXl2: true, span: { xl2: 12, base: 6 } })).toBe(12);
  });

  it('returns sm span when isScreenSm is true', () => {
    expect(getSpan({ ...allFalse, isScreenSm: true, span: { sm: 4, base: 2 } })).toBe(4);
  });
});
