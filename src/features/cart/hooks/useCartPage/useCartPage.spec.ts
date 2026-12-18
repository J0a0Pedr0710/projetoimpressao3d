import { act, renderHook } from '@testing-library/react';

import { useApp, useBillingAddress, useCart, useProfile } from '@/contexts';
import { cartController } from '@/controllers/cartController';
import { MockImport, MockValue } from '@/test/common/importMock';
import { mockAppContext, mockCartContext } from '@/test/mocks/contexts';
import { ETypeDocuments } from '@/types/enum';

import { useCartPage } from '.';

vi.mock('@/contexts');
vi.mock('@/controllers/cartController');
MockImport([useApp, useBillingAddress, useCart, useProfile]);

const address = {
  cep: '01310100',
  street: 'Avenida Paulista',
  number: '1000',
  complement: '',
  neighborhood: 'Bela Vista',
  city: 'São Paulo',
  state: 'SP',
  country: 'BR',
  isDefault: true,
};

const cart = {
  items: [
    {
      productId: 'p1',
      name: 'Vaso',
      imgUrl: null,
      quantity: 2,
      unitPrice: 50.1,
      lineTotal: 100.2,
      available: true,
      hasShippingData: true,
    },
  ],
  subtotal: 100.2,
  hasUnavailableItems: false,
};

const options = [
  {
    serviceId: 1,
    name: 'PAC',
    companyName: 'Correios',
    companyPicture: null,
    price: 20.35,
    deliveryTime: 7,
  },
  {
    serviceId: 2,
    name: 'SEDEX',
    companyName: 'Correios',
    companyPicture: null,
    price: 35.9,
    deliveryTime: 2,
  },
];

describe('useCartPage', () => {
  const onOrderCreated = vi.fn();
  const refreshCart = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    MockValue(useApp, mockAppContext);
    MockValue(useCart, { ...mockCartContext, cart, refreshCart });
    MockValue(useProfile, {
      profile: {
        address,
        addresses: [address],
        documents: [{ typeDocument: ETypeDocuments.CPF, valueDocument: '390.533.447-05' }],
      },
    });
    MockValue(useBillingAddress, { billingAddresses: [{ id: 'b1' }] });
    vi.mocked(cartController.quoteShipping).mockResolvedValue({
      cep: '01310100',
      subtotal: 100.2,
      options,
    });
  });

  it('starts with an empty CEP and quotes shipping after it is entered', async () => {
    const { result } = renderHook(() => useCartPage({ onOrderCreated }));
    expect(result.current.cep).toBe('');

    act(() => result.current.setCep('01310100'));
    await act(() => result.current.quoteShipping());

    expect(cartController.quoteShipping).toHaveBeenCalledWith('01310100');
    expect(result.current.shippingOptions).toEqual(options);
    expect(result.current.selectedServiceId).toBe(1);
  });

  it('computes the total from subtotal and the selected shipping without float errors', async () => {
    const { result } = renderHook(() => useCartPage({ onOrderCreated }));
    await act(() => result.current.quoteShipping('01310-100'));

    expect(result.current.total).toBe(120.55);
    act(() => result.current.setSelectedServiceId(2));
    expect(result.current.total).toBe(136.1);
  });

  it('rejects invalid CEPs before calling the API', async () => {
    const { result } = renderHook(() => useCartPage({ onOrderCreated }));
    await act(() => result.current.quoteShipping('123'));

    expect(cartController.quoteShipping).not.toHaveBeenCalled();
    expect(result.current.shippingError).toBeTruthy();
  });

  it('creates the order with the quoted service, expected total and an idempotency key', async () => {
    const order = { id: 'order-1' };
    vi.mocked(cartController.createOrder).mockResolvedValue({ order } as never);
    const { result } = renderHook(() => useCartPage({ onOrderCreated }));
    await act(() => result.current.quoteShipping('01310100'));

    await act(async () => {
      expect(await result.current.startCheckout()).toBe('done');
    });

    expect(cartController.createOrder).toHaveBeenCalledWith(
      expect.objectContaining({
        shippingServiceId: 1,
        expectedTotal: 120.55,
        checkoutKey: expect.stringMatching(/^[0-9a-f-]{36}$/),
        address: expect.objectContaining({ cep: '01310100' }),
      }),
    );
    expect(onOrderCreated).toHaveBeenCalledWith(order);
  });

  it('asks for a delivery address when the default address CEP differs from the quoted one', async () => {
    vi.mocked(cartController.quoteShipping).mockResolvedValue({
      cep: '20040020',
      subtotal: 100.2,
      options,
    });
    const { result } = renderHook(() => useCartPage({ onOrderCreated }));
    await act(() => result.current.quoteShipping('20040020'));

    await act(async () => {
      expect(await result.current.startCheckout()).toBe('address');
    });
    expect(cartController.createOrder).not.toHaveBeenCalled();
  });

  it('blocks checkout without shipping or with unavailable items', async () => {
    const { result, rerender } = renderHook(() => useCartPage({ onOrderCreated }));
    await act(async () => {
      expect(await result.current.startCheckout()).toBe('blocked');
    });

    MockValue(useCart, {
      ...mockCartContext,
      cart: { ...cart, hasUnavailableItems: true },
      refreshCart,
    });
    rerender();
    await act(async () => {
      expect(await result.current.startCheckout()).toBe('blocked');
    });
    expect(cartController.createOrder).not.toHaveBeenCalled();
  });

  it('refreshes cart and shipping when the server reports the price changed', async () => {
    vi.mocked(cartController.createOrder).mockRejectedValue({
      message: 'mudou',
      code: 'PriceChangedError',
      status: 409,
      currentTotal: 130,
    });
    const { result } = renderHook(() => useCartPage({ onOrderCreated }));
    await act(() => result.current.quoteShipping('01310100'));

    await act(async () => {
      await result.current.startCheckout();
    });

    expect(refreshCart).toHaveBeenCalled();
    expect(cartController.quoteShipping).toHaveBeenCalledTimes(2);
    expect(onOrderCreated).not.toHaveBeenCalled();
    expect(mockAppContext.openAlert).toHaveBeenCalledWith(expect.any(String), 'warning');
  });
});
