import { act, renderHook } from '@testing-library/react';
import { useNavigate } from 'react-router-dom';

import { useApp } from '@/contexts';
import { MockImport, MockValue } from '@/test/common/importMock';
import { mockAppContext } from '@/test/mocks/contexts';

import { useProductForm } from '.';

vi.mock('@/contexts');
vi.mock('react-router-dom');
MockImport([useApp]);

describe('useProductForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    MockValue(useApp, mockAppContext);
    MockValue(useNavigate, vi.fn());
  });

  it('should reject an invalid image file', () => {
    const { result } = renderHook(() => useProductForm('product-1'));
    const event = {
      target: { files: [new File(['data'], 'file.txt', { type: 'text/plain' })] },
    } as unknown as React.ChangeEvent<HTMLInputElement>;

    act(() => result.current.updateImage(event));

    expect(useApp().openAlert).toHaveBeenCalled();
  });
});
