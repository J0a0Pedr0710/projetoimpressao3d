import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getCountryFlagUrl } from '.';

vi.mock('@/constants/countries', () => ({
  countries: [
    { short: 'BR', flag: 'brazil' },
    { short: 'US', flag: 'united_states' },
  ],
}));

describe('getCountryFlagUrl', () => {
  const defaultUrlFlag =
    'https://plublic-postaqui-images.s3.us-east-1.amazonaws.com/flags';

  const match = vi.fn();
  const put = vi.fn();
  const open = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    match.mockResolvedValue(undefined);
    put.mockResolvedValue(undefined);
    open.mockResolvedValue({ match, put });

    vi.stubGlobal('caches', { open });
  });

  it('returns the cached URL when the country flag is already cached', async () => {
    const cachedUrl = `${defaultUrlFlag}/brazil-flag.png`;
    match.mockResolvedValue({ url: cachedUrl });

    await expect(getCountryFlagUrl('BR')).resolves.toBe(cachedUrl);
    expect(open).toHaveBeenCalledWith('country-flags-cache');
    expect(match).toHaveBeenCalledWith(cachedUrl);
  });

  it('fetches and caches the flag URL when it is not cached', async () => {
    const flagUrl = `${defaultUrlFlag}/united_states-flag.png`;
    const clonedResponse = { cloned: true };
    const response = {
      clone: vi.fn().mockReturnValue(clonedResponse),
    };
    const fetchMock = vi.fn().mockResolvedValue(response);
    vi.stubGlobal('fetch', fetchMock);

    await expect(getCountryFlagUrl('US')).resolves.toBe(flagUrl);
    expect(fetchMock).toHaveBeenCalledWith(flagUrl);
    expect(put).toHaveBeenCalledWith(flagUrl, clonedResponse);
  });

  it('returns the flag URL for an unknown country code', async () => {
    const flagUrl = `${defaultUrlFlag}/undefined-flag.png`;

    await expect(getCountryFlagUrl('XX')).resolves.toBe(flagUrl);
  });
});
