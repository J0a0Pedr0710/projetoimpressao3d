import { renderHook } from '@testing-library/react';

import { useApp } from '@/contexts';
import { MockImport, MockValue } from '@/test/common/importMock';
import { mockAppContext } from '@/test/mocks/contexts';

import { useScreenBreakpoints } from '.';

vi.mock('@/contexts');
MockImport([useApp]);

describe('useScreenBreakpoints', () => {
  it('should expose application breakpoints', () => {
    MockValue(useApp, mockAppContext);

    const { result } = renderHook(() => useScreenBreakpoints());

    expect(result.current.isScreenXs).toBe(mockAppContext.isScreenXs);
  });
});
