import { act, renderHook } from '@testing-library/react';

import { useApp } from '@/contexts';
import { ordersController } from '@/controllers/ordersController';
import { MockImport, MockValue } from '@/test/common/importMock';
import { mockAppContext } from '@/test/mocks/contexts';
import { EPaymentMethod } from '@/types/enum';

import { useOrderPayment } from '.';

vi.mock('@/contexts');
vi.mock('@/controllers/ordersController');
MockImport([useApp]);

const order = { id: 'order-1', total: 120.5 } as never;
const card = {
  token: 'tok',
  bin: '52541336',
  paymentMethodId: 'master',
  cardType: 'credit_card' as const,
  installments: 3,
  installmentAmount: 42.38,
  totalAmount: 127.13,
  lastFourDigits: '3564',
};

const paymentResponse = (overrides: Record<string, unknown>) => ({
  payment: {
    paymentId: 'ORD01',
    paymentType: 'card',
    paymentMethodId: 'master',
    status: 'paid',
    statusDetail: null,
    installments: 3,
    pixQrCode: null,
    pixQrCodeBase64: null,
    ticketUrl: null,
    boletoBarCode: null,
    boletoDigitableLine: null,
    expiresAt: null,
    ...overrides,
  },
});

describe('useOrderPayment', () => {
  const onFinished = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    MockValue(useApp, mockAppContext);
  });

  const payWith = async (method: EPaymentMethod, withCard = true) => {
    const { result } = renderHook(() => useOrderPayment(onFinished));
    act(() => result.current.startPayment(order));
    act(() => result.current.onPaymentMethodConfirmed(method, withCard ? card : undefined));
    await act(() => result.current.onFinalize());
    return result;
  };

  it('sends only the card token and the chosen installments', async () => {
    vi.mocked(ordersController.processPayment).mockResolvedValue(paymentResponse({}) as never);
    await payWith(EPaymentMethod.CREDIT);

    expect(ordersController.processPayment).toHaveBeenCalledWith('order-1', {
      paymentType: 'card',
      token: 'tok',
      bin: '52541336',
      paymentMethodId: 'master',
      cardType: 'credit_card',
      installments: 3,
    });
    expect(onFinished).toHaveBeenCalled();
  });

  it('reopens the payment form with the rejection reason when the card is declined', async () => {
    vi.mocked(ordersController.processPayment).mockResolvedValue(
      paymentResponse({ status: 'rejected', statusDetail: 'insufficient_amount' }) as never,
    );
    const result = await payWith(EPaymentMethod.CREDIT);

    expect(mockAppContext.openAlert).toHaveBeenCalledWith('Saldo ou limite insuficiente.', 'error');
    expect(result.current.isPaymentModalOpen).toBe(true);
    expect(result.current.pendingPayment).toBeNull();
    expect(onFinished).not.toHaveBeenCalled();
  });

  it('shows the Pix QR code for pending Pix payments', async () => {
    vi.mocked(ordersController.processPayment).mockResolvedValue(
      paymentResponse({
        paymentType: 'pix',
        status: 'pending',
        pixQrCode: 'qr',
        pixQrCodeBase64: 'b64',
      }) as never,
    );
    const result = await payWith(EPaymentMethod.PIX, false);

    expect(ordersController.processPayment).toHaveBeenCalledWith('order-1', { paymentType: 'pix' });
    expect(result.current.isResultModalOpen).toBe(true);
    expect(result.current.paymentResult).toMatchObject({ paymentType: 'pix', pixQrCode: 'qr' });
  });

  it('shows the boleto line and link for boleto payments', async () => {
    vi.mocked(ordersController.processPayment).mockResolvedValue(
      paymentResponse({
        paymentType: 'boleto',
        status: 'pending',
        ticketUrl: 'https://mp/b',
        boletoDigitableLine: '2379...',
      }) as never,
    );
    const result = await payWith(EPaymentMethod.BOLETO, false);

    expect(result.current.paymentResult).toMatchObject({
      paymentType: 'boleto',
      boletoUrl: 'https://mp/b',
      boletoBarCode: '2379...',
    });
  });

  it('does not treat in-process payments as approved', async () => {
    vi.mocked(ordersController.processPayment).mockResolvedValue(
      paymentResponse({ status: 'in_process' }) as never,
    );
    await payWith(EPaymentMethod.CREDIT);
    expect(mockAppContext.openAlert).toHaveBeenCalledWith(expect.any(String), 'info');
    expect(onFinished).toHaveBeenCalled();
  });

  it('discards the single-use card token when the customer edits the payment', () => {
    const { result } = renderHook(() => useOrderPayment(onFinished));
    act(() => result.current.startPayment(order));
    act(() => result.current.onPaymentMethodConfirmed(EPaymentMethod.CREDIT, card));
    act(() => result.current.onEdit());

    expect(result.current.pendingPayment).toBeNull();
    expect(result.current.isPaymentModalOpen).toBe(true);
  });
});
