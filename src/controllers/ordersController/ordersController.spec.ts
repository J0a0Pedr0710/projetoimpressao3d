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
        paymentId: 'ORD01',
        paymentType: 'pix',
        status: 'pending',
        paymentMethodId: 'pix',
        pixQrCode: 'pix-code',
        pixQrCodeBase64: 'base64-image',
      },
    };

    apiMock({ method: 'post', data: response });

    await expect(
      ordersController.processPayment('order-1', { paymentType: 'pix' }),
    ).resolves.toEqual(response);
    expect(apiProject3DServer.post).toHaveBeenCalledWith('/orders/order-1/payment', {
      paymentType: 'pix',
    });
  });

  it('sends only the card token and the customer choices for card payments', async () => {
    apiMock({ method: 'post', data: { payment: { paymentId: 'ORD02', status: 'paid' } } });
    const body = {
      paymentType: 'card' as const,
      token: 'card-token',
      bin: '52541336',
      paymentMethodId: 'master',
      cardType: 'credit_card' as const,
      installments: 3,
    };

    await ordersController.processPayment('order-1', body);

    expect(apiProject3DServer.post).toHaveBeenCalledWith('/orders/order-1/payment', body);
    const sent = JSON.stringify(vi.mocked(apiProject3DServer.post).mock.calls[0][1]);
    expect(sent).not.toMatch(/cardNumber|securityCode|cvv/i);
  });

  it('fetches installment options computed by the back-end for the order', async () => {
    const response = { amount: 120.5, plans: [] };
    apiMock({ method: 'get', data: response });

    await expect(ordersController.getInstallments('order-1', '52541336')).resolves.toEqual(
      response,
    );
    expect(apiProject3DServer.get).toHaveBeenCalledWith('/orders/order-1/installments', {
      params: { bin: '52541336' },
    });
  });

  it('rejects with the error message when the request fails', async () => {
    apiMock({ method: 'get', error: true, data: { description: 'Unauthorized' } });

    await expect(ordersController.getOrders()).rejects.toBe('Unauthorized');
  });
});
