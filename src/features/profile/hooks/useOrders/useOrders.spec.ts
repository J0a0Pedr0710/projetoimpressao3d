import { act, renderHook, waitFor } from '@testing-library/react';

import { useApp } from '@/contexts';
import { ordersController } from '@/controllers/ordersController';
import { apiMock } from '@/test/common/apiMock';
import { MockImport, MockValue } from '@/test/common/importMock';
import { mockAppContext } from '@/test/mocks/contexts';

import { ORDERS_POLLING_INTERVAL_MS, ORDERS_POLLING_MAX_MS, useOrders } from '.';

vi.mock('@/contexts');
MockImport([useApp]);

const order = (overrides: Record<string, unknown>) => ({
  id: 'order-1',
  paymentStatus: 'pending',
  payment: { id: 'ORD01' },
  ...overrides,
});

describe('useOrders', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useRealTimers();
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

  it('polls silently while a payment awaits confirmation and stops after the time limit', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const getOrders = vi
      .spyOn(ordersController, 'getOrders')
      .mockResolvedValue({ orders: [order({})] } as never);

    renderHook(() => useOrders());
    await waitFor(() => expect(getOrders).toHaveBeenCalledTimes(1));

    await act(async () => {
      await vi.advanceTimersByTimeAsync(ORDERS_POLLING_INTERVAL_MS);
    });
    expect(getOrders).toHaveBeenCalledTimes(2);
    expect(mockAppContext.setLoading).toHaveBeenCalledTimes(2); // só a carga inicial (true/false)

    await act(async () => {
      await vi.advanceTimersByTimeAsync(ORDERS_POLLING_MAX_MS + ORDERS_POLLING_INTERVAL_MS);
    });
    const callsAfterLimit = getOrders.mock.calls.length;
    await act(async () => {
      await vi.advanceTimersByTimeAsync(ORDERS_POLLING_INTERVAL_MS * 3);
    });
    expect(getOrders).toHaveBeenCalledTimes(callsAfterLimit);
  });

  it('does not poll when no payment is pending', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const getOrders = vi
      .spyOn(ordersController, 'getOrders')
      .mockResolvedValue({ orders: [order({ paymentStatus: 'paid' })] } as never);

    renderHook(() => useOrders());
    await waitFor(() => expect(getOrders).toHaveBeenCalledTimes(1));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(ORDERS_POLLING_INTERVAL_MS * 2);
    });
    expect(getOrders).toHaveBeenCalledTimes(1);
  });
});
