import { apiProject3DServer } from '@/services/api';
import { apiMock } from '@/test/common/apiMock';

import { ordersController } from '.';

describe('ordersController', () => {
  it('fetches the orders list for the authenticated user', async () => {
    const response = { orders: [{ id: 'order-1', total: 100, status: 'pending' }] };

    apiMock({ method: 'get', data: response });

    await expect(ordersController.getOrders()).resolves.toEqual(response);
    expect(apiProject3DServer.get).toHaveBeenCalledWith('/orders/list');
  });

  it('rejects with the error message when the request fails', async () => {
    apiMock({ method: 'get', error: true, data: { description: 'Unauthorized' } });

    await expect(ordersController.getOrders()).rejects.toBeDefined();
  });
});
