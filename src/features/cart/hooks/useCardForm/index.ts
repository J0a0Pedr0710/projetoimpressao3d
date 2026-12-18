import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import type { IInstallmentPlan } from 'models';

import { messages } from '@/assets/messages';
import { ordersController } from '@/controllers/ordersController';
import {
  type IMercadoPagoField,
  type IMercadoPagoInstance,
  getMercadoPago,
} from '@/services/mercadoPago';

export const CARD_FIELD_IDS = {
  cardNumber: 'mp-card-number',
  expirationDate: 'mp-expiration-date',
  securityCode: 'mp-security-code',
} as const;

export type ICardType = 'credit_card' | 'debit_card';

export type ICardPaymentData = {
  token: string;
  bin: string;
  paymentMethodId: string;
  cardType: ICardType;
  installments: number;
  installmentAmount: number;
  totalAmount: number;
  lastFourDigits: string | null;
};

type IUseCardForm = {
  orderId: string | null;
  cardType: ICardType;
  enabled: boolean;
  identification: { type: string; number: string } | null;
};

const FIELD_STYLE = { fontSize: '14px', fontFamily: 'inherit', color: '#1F1F1F' };

const waitForContainers = (ids: string[], attempts = 20): Promise<boolean> =>
  new Promise((resolve) => {
    const check = (left: number) => {
      if (ids.every((id) => document.getElementById(id))) return resolve(true);
      if (left === 0) return resolve(false);
      requestAnimationFrame(() => check(left - 1));
    };
    check(attempts);
  });

export const useCardForm = ({ orderId, cardType, enabled, identification }: IUseCardForm) => {
  const mpRef = useRef<IMercadoPagoInstance | null>(null);
  const [cardholderName, setCardholderName] = useState('');
  const [bin, setBin] = useState<string | null>(null);
  const [plans, setPlans] = useState<IInstallmentPlan[]>([]);
  const [installments, setInstallments] = useState<number | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isLoadingInstallments, setIsLoadingInstallments] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;

    let isCurrent = true;
    const fields: IMercadoPagoField[] = [];

    void getMercadoPago()
      .then(async (mp) => {
        const mounted = await waitForContainers(Object.values(CARD_FIELD_IDS));
        if (!isCurrent || !mounted) return;
        mpRef.current = mp;

        const cardNumber = mp.fields
          .create('cardNumber', { placeholder: messages.labels.cardNumber, style: FIELD_STYLE })
          .mount(CARD_FIELD_IDS.cardNumber);
        const expirationDate = mp.fields
          .create('expirationDate', { placeholder: 'MM/AA', style: FIELD_STYLE })
          .mount(CARD_FIELD_IDS.expirationDate);
        const securityCode = mp.fields
          .create('securityCode', { placeholder: messages.labels.securityCode, style: FIELD_STYLE })
          .mount(CARD_FIELD_IDS.securityCode);
        fields.push(cardNumber, expirationDate, securityCode);

        cardNumber.on('binChange', (data) => {
          const value = typeof data.bin === 'string' && data.bin.length >= 6 ? data.bin : null;
          setBin(value);
        });

        setIsReady(true);
      })
      .catch(() => {
        if (isCurrent) setError(messages.errors.paymentSdkUnavailable);
      });

    return () => {
      isCurrent = false;
      fields.forEach((field) => field.unmount());
      setIsReady(false);
      setBin(null);
      setPlans([]);
      setInstallments(null);
      setError(null);
    };
  }, [enabled]);

  useEffect(() => {
    if (!bin || !orderId) {
      setPlans([]);
      return;
    }

    let isCurrent = true;
    setIsLoadingInstallments(true);
    setError(null);
    ordersController
      .getInstallments(orderId, bin)
      .then(({ plans }) => {
        if (isCurrent) setPlans(plans);
      })
      .catch(() => {
        if (!isCurrent) return;
        setPlans([]);
        setError(messages.errors.installmentsUnavailable);
      })
      .finally(() => {
        if (isCurrent) setIsLoadingInstallments(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [bin, orderId]);

  const plan = useMemo(
    () => plans.find((item) => item.paymentTypeId === cardType) ?? null,
    [plans, cardType],
  );

  const installmentOptions = useMemo(
    () =>
      (plan?.options ?? []).filter(
        (option) => cardType === 'credit_card' || option.installments === 1,
      ),
    [plan, cardType],
  );

  useEffect(() => {
    setInstallments(installmentOptions[0]?.installments ?? null);
  }, [installmentOptions]);

  const selectedOption =
    installmentOptions.find((option) => option.installments === installments) ?? null;

  const cardTypeNotSupported = Boolean(bin && !isLoadingInstallments && plans.length > 0 && !plan);

  const submit = useCallback(async (): Promise<ICardPaymentData | null> => {
    const mp = mpRef.current;
    if (!mp || !identification) {
      setError(messages.errors.paymentSdkUnavailable);
      return null;
    }
    if (cardholderName.trim().length < 3 || !bin) {
      setError(messages.errors.cardDataInvalid);
      return null;
    }
    if (!plan) {
      setError(
        cardTypeNotSupported
          ? messages.errors.cardTypeNotSupported
          : messages.errors.installmentsUnavailable,
      );
      return null;
    }
    if (!selectedOption) {
      setError(messages.errors.selectInstallments);
      return null;
    }

    try {
      const token = await mp.fields.createCardToken({
        cardholderName: cardholderName.trim(),
        identificationType: identification.type,
        identificationNumber: identification.number,
      });
      if (!token?.id) throw new Error('missing token');

      setError(null);
      return {
        token: token.id,
        bin,
        paymentMethodId: plan.paymentMethodId,
        cardType,
        installments: selectedOption.installments,
        installmentAmount: selectedOption.installmentAmount,
        totalAmount: selectedOption.totalAmount,
        lastFourDigits: token.last_four_digits ?? null,
      };
    } catch {
      setError(messages.errors.cardTokenError);
      return null;
    }
  }, [bin, cardType, cardTypeNotSupported, cardholderName, identification, plan, selectedOption]);

  return {
    cardholderName,
    setCardholderName,
    bin,
    plan,
    installmentOptions,
    installments,
    setInstallments,
    selectedOption,
    isReady,
    isLoadingInstallments,
    cardTypeNotSupported,
    error,
    submit,
  };
};
