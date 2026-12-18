import { act, renderHook } from '@testing-library/react';

import { useHelpWhatsapp } from '.';

describe('useHelpWhatsapp', () => {
  it('should open the WhatsApp support link', () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    const { result } = renderHook(() => useHelpWhatsapp());

    act(() => result.current.fnViewPostageWhatsapp());

    expect(openSpy).toHaveBeenCalled();
  });
});
