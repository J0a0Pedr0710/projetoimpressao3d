import { useState } from 'react';

import type { IOrder } from 'models';
import type { IMercadoPagoPayment } from 'props';
import type { IApiError, IPaymentResponse } from 'response';

import { messages } from '@/assets/messages';
import { useApp } from '@/contexts';
import { ordersController } from '@/controllers/ordersController';
import type { ICardPaymentData } from '@/features/cart/hooks/useCardForm';
import type { IPaymentResult } from '@/features/catalog/organisms/buyResultModal/types';
import { EPaymentMethod } from '@/types/enum';

type IPendingPayment = {
  method: EPaymentMethod;
  card?: ICardPaymentData;
};

const rejectionMessage = (statusDetail: string | null) =>
  (statusDetail && messages.errors.paymentRejectedReasons[statusDetail]) ||
  messages.errors.paymentRejected;

const toPaymentBody = ({ method, card }: IPendingPayment): IMercadoPagoPayment | null => {
  if (method === EPaymentMethod.PIX) return { paymentType: 'pix' };
  if (method === EPaymentMethod.BOLETO) return { paymentType: 'boleto' };
  if (!card) return null;
  return {
    paymentType: 'card',
    token: card.token,
    bin: card.bin,
    paymentMethodId: card.paymentMethodId,
    cardType: card.cardType,
    installments: card.installments,
  };
};

const toResult = (payment: IPaymentResponse['payment']): IPaymentResult | null => {
  if (payment.paymentType === 'pix' && payment.pixQrCode && payment.pixQrCodeBase64) {
    return {
      paymentType: 'pix',
      paymentId: payment.paymentId,
      status: payment.status,
      pixQrCode: payment.pixQrCode,
      pixQrCodeBase64: payment.pixQrCodeBase64,
    };
  }
  const boletoCode = payment.boletoDigitableLine ?? payment.boletoBarCode;
  if (payment.paymentType === 'boleto' && payment.ticketUrl && boletoCode) {
    return {
      paymentType: 'boleto',
      paymentId: payment.paymentId,
      status: payment.status,
      boletoUrl: payment.ticketUrl,
      boletoBarCode: boletoCode,
    };
  }
  return null;
};

export const useOrderPayment = (onFinished: () => void) => {
  const { openAlert, setLoading } = useApp();
  const [order, setOrder] = useState<IOrder | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [pendingPayment, setPendingPayment] = useState<IPendingPayment | null>(null);
  const [paymentResult, setPaymentResult] = useState<IPaymentResult | null>(null);
  const [isResultModalOpen, setIsResultModalOpen] = useState(false);

  const startPayment = (orderToPay: IOrder) => {
    setOrder(orderToPay);
    setPendingPayment(null);
    setIsPaymentModalOpen(true);
  };

  const onPaymentMethodConfirmed = (method: EPaymentMethod, card?: ICardPaymentData) => {
    setPendingPayment({ method, card });
    setIsPaymentModalOpen(false);
    setIsConfirmModalOpen(true);
  };

  const onEdit = () => {
    setPendingPayment(null);
    setIsConfirmModalOpen(false);
    setIsPaymentModalOpen(true);
  };

  const closeAll = () => {
    setIsPaymentModalOpen(false);
    setIsConfirmModalOpen(false);
    setPendingPayment(null);
  };

  const finish = () => {
    closeAll();
    onFinished();
  };

  const onFinalize = async () => {
    if (!order || !pendingPayment) return;
    const body = toPaymentBody(pendingPayment);
    if (!body) return;

    setIsConfirmModalOpen(false);
    setLoading(true);
    try {
      const { payment } = await ordersController.processPayment(order.id, body);

      if (payment.status === 'paid') {
        openAlert(messages.success.paymentApproved, 'success');
        finish();
        return;
      }

      if (payment.status === 'in_process') {
        openAlert(messages.success.paymentProcessing, 'info');
        finish();
        return;
      }

      if (payment.status === 'rejected' || payment.status === 'canceled') {
        openAlert(rejectionMessage(payment.statusDetail), 'error');
        setPendingPayment(null);
        setIsPaymentModalOpen(true);
        return;
      }

      const result = toResult(payment);
      if (result) {
        setPaymentResult(result);
        setIsResultModalOpen(true);
        return;
      }

      openAlert(messages.success.orderCreated, 'success');
      finish();
    } catch (error) {
      const apiError = error as IApiError;
      openAlert(apiError?.message ?? messages.errors.unknownError, 'error');
      if (
        apiError?.code === 'PaymentInProgressError' ||
        apiError?.code === 'OrderPaymentAlreadyCreatedError'
      ) {
        finish();
        return;
      }
      setPendingPayment(null);
      setIsPaymentModalOpen(true);
    } finally {
      setLoading(false);
    }
  };

  const closeResult = () => {
    setIsResultModalOpen(false);
    finish();
  };

  return {
    order,
    startPayment,
    isPaymentModalOpen,
    closePaymentModal: finish,
    isConfirmModalOpen,
    closeConfirmModal: finish,
    pendingPayment,
    onPaymentMethodConfirmed,
    onEdit,
    onFinalize,
    paymentResult,
    isResultModalOpen,
    closeResult,
  };
};
