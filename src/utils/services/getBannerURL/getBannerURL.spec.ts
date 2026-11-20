import { describe, expect, it } from 'vitest';

import { getBannerURL } from '.';

describe('getBannerURL', () => {
  it('returns a URL containing a banner number between 1 and 4', () => {
    const url = getBannerURL();
    expect(url).toMatch(/banner[1-4]_345x660\.webp$/);
  });

  it('returns a valid S3 URL', () => {
    const url = getBannerURL();
    expect(url).toContain('https://3d-project-image.s3.us-east-1.amazonaws.com');
  });
});
