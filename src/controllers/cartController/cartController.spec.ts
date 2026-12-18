import { apiProject3DServer } from '@/services/api';
import { apiMock } from '@/test/common/apiMock';

import { cartController } from '.';

describe('cartController', () => {
  it('adds a product to the authenticated user cart', async () => {
    const item = {
      productId: 'product-id',
      quantity: 100,
    };
    const response = {
      cart: [
        {
          ...item,
          price: 25,
          name: 'Produto',
          imgUrl: 'https://example.com/product.png',
        },
      ],
    };

    apiMock({
      method: 'post',
      data: response,
    });

    await expect(cartController.addCart(item)).resolves.toEqual(response);
    expect(apiProject3DServer.post).toHaveBeenCalledWith('/cart', item);
  });

  it('creates an order with address, chosen shipping, expected total and idempotency key', async () => {
    const payload = {
      address: {
        cep: '01310100',
        street: 'Avenida Paulista',
        number: '100',
        complement: 'Apto 12',
        neighborhood: 'Bela Vista',
        city: 'São Paulo',
        state: 'SP',
      },
      shippingServiceId: 1,
      expectedTotal: 70.5,
      checkoutKey: '3f1c3c2e-9f7a-4f5e-9d0f-6f4f1b2b7a11',
    };
    const response = { order: { id: 'order-id', total: 70.5 } };

    apiMock({ method: 'post', data: response });

    await expect(cartController.createOrder(payload)).resolves.toEqual(response);
    expect(apiProject3DServer.post).toHaveBeenCalledWith('/orders', payload);
  });

  it('loads, updates and removes cart items', async () => {
    const cart = { items: [], subtotal: 0, hasUnavailableItems: false };

    apiMock({ method: 'get', data: { cart } });
    await expect(cartController.getCart()).resolves.toEqual({ cart });
    expect(apiProject3DServer.get).toHaveBeenCalledWith('/cart');

    apiMock({ method: 'patch', data: { cart } });
    await cartController.updateCartItem({ productId: 'p1', quantity: 100 });
    expect(apiProject3DServer.patch).toHaveBeenCalledWith('/cart/items/p1', { quantity: 100 });

    apiMock({ method: 'delete', data: { cart } });
    await cartController.removeCartItem('p1');
    expect(apiProject3DServer.delete).toHaveBeenCalledWith('/cart/items/p1');
  });

  it('quotes shipping for the stored cart using only the CEP', async () => {
    const response = { cep: '01310100', subtotal: 50, options: [] };
    apiMock({ method: 'post', data: response });

    await expect(cartController.quoteShipping('01310100')).resolves.toEqual(response);
    expect(apiProject3DServer.post).toHaveBeenCalledWith('/shipping/quote', { cep: '01310100' });
  });

  it('rejects order creation with the API error code (e.g. price changed)', async () => {
    vi.spyOn(apiProject3DServer, 'post').mockRejectedValue({
      response: {
        status: 409,
        data: { message: 'Os valores mudaram', code: 'PriceChangedError', currentTotal: 80 },
      },
    });

    await expect(
      cartController.createOrder({
        address: {
          cep: '01310100',
          street: 'Rua',
          number: '1',
          neighborhood: 'Centro',
          city: 'São Paulo',
          state: 'SP',
        },
        shippingServiceId: 1,
        expectedTotal: 70,
        checkoutKey: 'k',
      }),
    ).rejects.toEqual({
      message: 'Os valores mudaram',
      code: 'PriceChangedError',
      status: 409,
      currentTotal: 80,
    });
  });
});
