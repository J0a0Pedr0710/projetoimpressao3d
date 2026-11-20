import { renderHook, waitFor } from '@testing-library/react';

import { useApp } from '@/contexts';
import { apiMock } from '@/test/common/apiMock';
import { MockImport, MockValue } from '@/test/common/importMock';
import { mockAppContext } from '@/test/mocks/contexts';

import { useProducts } from '.';

vi.mock('@/contexts');
MockImport([useApp]);

describe('useProducts', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    MockValue(useApp, mockAppContext);
  });

  it('should load products', async () => {
    apiMock({
      data: { products: [{ id: '1', name: 'Produto', description: 'Descricao', price: 10 }] },
      method: 'get',
      instance: 'apiProject3DServer',
    });

    const { result } = renderHook(() => useProducts());

    await waitFor(() => expect(result.current.products).toHaveLength(1));
  });
});
