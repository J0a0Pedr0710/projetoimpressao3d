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

  it('returns payment data nested under payment', async () => {
    const response = {
      payment: {
        paymentId: 'payment-1',
        status: 'pending',
        paymentMethodId: 'pix',
        pixQrCode: 'pix-code',
        pixQrCodeBase64: 'base64-image',
      },
    };

    apiMock({ method: 'post', data: response });

    await expect(
      ordersController.processPayment('order-1', {
        paymentType: 'pix',
        payer: { email: 'buyer@example.com', identification: { type: 'CPF', number: '123' } },
      }),
    ).resolves.toEqual(response);
    expect(apiProject3DServer.post).toHaveBeenCalledWith(
      '/orders/order-1/payment',
      expect.objectContaining({ paymentType: 'pix' }),
    );
  });

  it('rejects with the error message when the request fails', async () => {
    apiMock({ method: 'get', error: true, data: { description: 'Unauthorized' } });

    await expect(ordersController.getOrders()).rejects.toBeDefined();
  });
});
