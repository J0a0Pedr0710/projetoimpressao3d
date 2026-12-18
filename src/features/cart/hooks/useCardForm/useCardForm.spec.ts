import { act, renderHook, waitFor } from '@testing-library/react';

import { ordersController } from '@/controllers/ordersController';
import { getMercadoPago } from '@/services/mercadoPago';

import { CARD_FIELD_IDS, useCardForm } from '.';

vi.mock('@/controllers/ordersController');
vi.mock('@/services/mercadoPago');

const plans = [
  {
    paymentMethodId: 'master',
    paymentTypeId: 'credit_card',
    issuerId: '24',
    issuerName: 'Mastercard',
    options: [
      {
        installments: 1,
        installmentAmount: 120.5,
        totalAmount: 120.5,
        installmentRate: 0,
        recommendedMessage: null,
      },
      {
        installments: 3,
        installmentAmount: 42.38,
        totalAmount: 127.13,
        installmentRate: 5.5,
        recommendedMessage: null,
      },
    ],
  },
  {
    paymentMethodId: 'debmaster',
    paymentTypeId: 'debit_card',
    issuerId: null,
    issuerName: null,
    options: [
      {
        installments: 1,
        installmentAmount: 120.5,
        totalAmount: 120.5,
        installmentRate: 0,
        recommendedMessage: null,
      },
      {
        installments: 2,
        installmentAmount: 60.25,
        totalAmount: 120.5,
        installmentRate: 0,
        recommendedMessage: null,
      },
    ],
  },
];

describe('useCardForm', () => {
  let binHandler: ((data: Record<string, unknown>) => void) | undefined;
  const createCardToken = vi.fn();
  const unmount = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    binHandler = undefined;
    Object.values(CARD_FIELD_IDS).forEach((id) => {
      const div = document.createElement('div');
      div.id = id;
      document.body.appendChild(div);
    });
    const field = {
      mount: () => field,
      unmount,
      on: (event: string, cb: (data: Record<string, unknown>) => void) => {
        if (event === 'binChange') binHandler = cb;
      },
    };
    vi.mocked(getMercadoPago).mockResolvedValue({
      fields: { create: () => field, createCardToken },
    } as never);
    vi.mocked(ordersController.getInstallments).mockResolvedValue({ amount: 120.5, plans });
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  const setup = (cardType: 'credit_card' | 'debit_card' = 'credit_card') =>
    renderHook(() =>
      useCardForm({
        orderId: 'order-1',
        cardType,
        enabled: true,
        identification: { type: 'CPF', number: '39053344705' },
      }),
    );

  it('mounts the secure fields and loads installments from the back-end when the BIN changes', async () => {
    const { result } = setup();
    await waitFor(() => expect(result.current.isReady).toBe(true));

    act(() => binHandler?.({ bin: '52541336' }));

    await waitFor(() => expect(result.current.installmentOptions).toHaveLength(2));
    expect(ordersController.getInstallments).toHaveBeenCalledWith('order-1', '52541336');
    expect(result.current.plan?.paymentMethodId).toBe('master');
  });

  it('offers a single installment for debit cards even if the API lists more', async () => {
    const { result } = setup('debit_card');
    await waitFor(() => expect(result.current.isReady).toBe(true));
    act(() => binHandler?.({ bin: '49151120' }));

    await waitFor(() => expect(result.current.plan?.paymentMethodId).toBe('debmaster'));
    expect(result.current.installmentOptions.map((o) => o.installments)).toEqual([1]);
  });

  it('creates the card token with the cardholder data and returns the chosen option', async () => {
    createCardToken.mockResolvedValue({ id: 'tok-1', last_four_digits: '3564' });
    const { result } = setup();
    await waitFor(() => expect(result.current.isReady).toBe(true));
    act(() => binHandler?.({ bin: '52541336' }));
    await waitFor(() => expect(result.current.installmentOptions).toHaveLength(2));

    act(() => {
      result.current.setCardholderName('APRO');
      result.current.setInstallments(3);
    });

    let data: Awaited<ReturnType<typeof result.current.submit>> = null;
    await act(async () => {
      data = await result.current.submit();
    });

    expect(createCardToken).toHaveBeenCalledWith({
      cardholderName: 'APRO',
      identificationType: 'CPF',
      identificationNumber: '39053344705',
    });
    expect(data).toEqual({
      token: 'tok-1',
      bin: '52541336',
      paymentMethodId: 'master',
      cardType: 'credit_card',
      installments: 3,
      installmentAmount: 42.38,
      totalAmount: 127.13,
      lastFourDigits: '3564',
    });
  });

  it('does not create a token without card data', async () => {
    const { result } = setup();
    await waitFor(() => expect(result.current.isReady).toBe(true));

    await act(async () => {
      expect(await result.current.submit()).toBeNull();
    });
    expect(createCardToken).not.toHaveBeenCalled();
    expect(result.current.error).toBeTruthy();
  });

  it('unmounts the secure fields on cleanup', async () => {
    const { result, unmount: unmountHook } = setup();
    await waitFor(() => expect(result.current.isReady).toBe(true));
    unmountHook();
    expect(unmount).toHaveBeenCalledTimes(3);
  });
});
