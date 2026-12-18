/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, expect, it } from 'vitest';

import { mergeRouteHandle } from '.';

describe('mergeRouteHandle', () => {
  it('returns an empty object when matches array is empty', () => {
    expect(mergeRouteHandle([])).toEqual({});
  });

  it('merges handles from all matches into a single object', () => {
    const matches = [{ handle: { title: 'Catálogo' } }, { handle: { showBack: true } }] as any;

    expect(mergeRouteHandle(matches)).toEqual({ title: 'Catálogo', showBack: true });
  });

  it('later matches override earlier ones for the same key', () => {
    const matches = [{ handle: { title: 'Primeiro' } }, { handle: { title: 'Segundo' } }] as any;

    expect(mergeRouteHandle(matches)).toEqual({ title: 'Segundo' });
  });

  it('ignores matches with undefined handle', () => {
    const matches = [{ handle: undefined }, { handle: { title: 'Catálogo' } }] as any;

    expect(mergeRouteHandle(matches)).toEqual({ title: 'Catálogo' });
  });
});
