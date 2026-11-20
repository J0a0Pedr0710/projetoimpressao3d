import { describe, expect, it, vi } from 'vitest';

import { getWhatsappMessageLink } from '.';

vi.mock('@/constants/env', () => ({
  env: { WHATSAPP_NUMBER: '5535999999999' },
}));

describe('getWhatsappMessageLink', () => {
  it('returns a WhatsApp link with the configured number', () => {
    const link = getWhatsappMessageLink('Olá!');
    expect(link).toContain('https://wa.me/5535999999999');
  });

  it('encodes the message in the URL', () => {
    const link = getWhatsappMessageLink('Olá mundo!');
    expect(link).toContain(encodeURIComponent('Olá mundo!'));
  });
});
