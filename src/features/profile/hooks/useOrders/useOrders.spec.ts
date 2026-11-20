import { renderHook, waitFor } from '@testing-library/react';

import { useApp } from '@/contexts';
import { apiMock } from '@/test/common/apiMock';
import { MockImport, MockValue } from '@/test/common/importMock';
import { mockAppContext } from '@/test/mocks/contexts';

import { useOrders } from '.';

vi.mock('@/contexts');
MockImport([useApp]);

describe('useOrders', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    MockValue(useApp, mockAppContext);
  });

  it('should load orders', async () => {
    apiMock({
      data: { orders: [] },
      method: 'get',
      instance: 'apiProject3DServer',
    });

    const { result } = renderHook(() => useOrders());

    await waitFor(() => expect(result.current.orders).toEqual([]));
  });
});
