import { renderHook, waitFor } from '@testing-library/react';

import { useApp } from '@/contexts';
import { apiMock } from '@/test/common/apiMock';
import { MockImport, MockValue } from '@/test/common/importMock';
import { mockAppContext } from '@/test/mocks/contexts';

import { useProduct } from '.';

vi.mock('@/contexts');
MockImport([useApp]);

describe('useProduct', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    MockValue(useApp, mockAppContext);
  });

  it('should load a product', async () => {
    apiMock({
      data: { product: { id: '1', name: 'Produto', description: 'Descricao', price: 10 } },
      method: 'get',
      instance: 'apiProject3DServer',
    });

    const { result } = renderHook(() => useProduct('1'));

    await waitFor(() => expect(result.current.product?.id).toBe('1'));
  });
});
