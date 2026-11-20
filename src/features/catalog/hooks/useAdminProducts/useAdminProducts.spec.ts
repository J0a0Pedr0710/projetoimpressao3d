import { renderHook, waitFor } from '@testing-library/react';

import { useApp } from '@/contexts';
import { apiMock } from '@/test/common/apiMock';
import { MockImport, MockValue } from '@/test/common/importMock';
import { mockAppContext } from '@/test/mocks/contexts';

import { useAdminProducts } from '.';

vi.mock('@/contexts');
MockImport([useApp]);

describe('useAdminProducts', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    MockValue(useApp, mockAppContext);
  });

  it('should load administrator products', async () => {
    apiMock({
      data: { products: [{ id: '1', name: 'Administrador', active: true }] },
      method: 'get',
      instance: 'apiProject3DServer',
    });

    const { result } = renderHook(() => useAdminProducts());

    await waitFor(() => expect(result.current.products).toHaveLength(1));
  });
});
