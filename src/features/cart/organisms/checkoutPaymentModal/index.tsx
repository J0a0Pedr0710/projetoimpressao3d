import { useState } from 'react';

import { messages } from '@/assets/messages';
import { useCardForm } from '@/features/cart/hooks/useCardForm';
import { OrderTotals } from '@/features/cart/molecules/orderTotals';
import { CardPaymentForm } from '@/features/cart/organisms/cardPaymentForm';
import { Button } from '@/features/shared/atoms/button';
import { Icon } from '@/features/shared/atoms/icons';
import { Modal } from '@/features/shared/atoms/modal';
import { Text } from '@/features/shared/atoms/text';
import { Title } from '@/features/shared/atoms/title';
import { EPaymentMethod } from '@/types/enum';

import {
  CloseButton,
  Footer,
  Header,
  PaymentMethodButton,
  PaymentMethodSelector,
  Wrapper,
} from './style';
import type { ICheckoutPaymentModal } from './types';

const PAYMENT_METHODS = [
  { method: EPaymentMethod.CREDIT, label: messages.texts.creditCard },
  { method: EPaymentMethod.DEBIT, label: messages.texts.debitCard },
  { method: EPaymentMethod.PIX, label: messages.texts.pix },
  { method: EPaymentMethod.BOLETO, label: messages.texts.boleto },
];

export const CheckoutPaymentModal = ({
  isOpen,
  onClose,
  order,
  identification,
  onConfirm,
}: ICheckoutPaymentModal) => {
  const [method, setMethod] = useState<EPaymentMethod>(EPaymentMethod.CREDIT);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isCard = method === EPaymentMethod.CREDIT || method === EPaymentMethod.DEBIT;
  const cardForm = useCardForm({
    orderId: order?.id ?? null,
    cardType: method === EPaymentMethod.DEBIT ? 'debit_card' : 'credit_card',
    enabled: isOpen && isCard,
    identification,
  });

  const confirm = async () => {
    if (!isCard) {
      onConfirm(method);
      return;
    }
    setIsSubmitting(true);
    try {
      const card = await cardForm.submit();
      if (card) onConfirm(method, card);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <Wrapper>
        <Header>
          <Title size="2xl" isBold>
            {messages.texts.paymentMethod}
          </Title>
          <CloseButton type="button" onClick={onClose} aria-label={messages.texts.cancel}>
            <Icon icon="x" color="neutral900" />
          </CloseButton>
        </Header>

        {order && (
          <OrderTotals
            subtotal={order.subtotal}
            shippingCost={order.shippingCost}
            total={order.total}
          />
        )}

        <PaymentMethodSelector role="radiogroup" aria-label={messages.texts.paymentMethod}>
          {PAYMENT_METHODS.map((item) => (
            <PaymentMethodButton
              key={item.method}
              type="button"
              role="radio"
              aria-checked={method === item.method}
              $isSelected={method === item.method}
              onClick={() => setMethod(item.method)}
            >
              {item.label}
            </PaymentMethodButton>
          ))}
        </PaymentMethodSelector>

        {isCard && (
          <CardPaymentForm
            cardholderName={cardForm.cardholderName}
            onChangeCardholderName={cardForm.setCardholderName}
            installmentOptions={cardForm.installmentOptions}
            installments={cardForm.installments}
            onChangeInstallments={cardForm.setInstallments}
            isLoadingInstallments={cardForm.isLoadingInstallments}
            showInstallments={method === EPaymentMethod.CREDIT}
            isReady={cardForm.isReady}
            error={
              cardForm.cardTypeNotSupported ? messages.errors.cardTypeNotSupported : cardForm.error
            }
          />
        )}

        {method === EPaymentMethod.PIX && <Text size="sm">{messages.texts.pixInfo}</Text>}
        {method === EPaymentMethod.BOLETO && <Text size="sm">{messages.texts.boletoInfo}</Text>}

        <Footer>
          <Button type="button" variant="secondary" onClick={onClose}>
            {messages.texts.cancel}
          </Button>
          <Button
            type="button"
            onClick={() => void confirm()}
            isLoading={isSubmitting}
            disabled={isSubmitting || (isCard && !cardForm.isReady)}
          >
            {messages.texts.reviewOrder}
          </Button>
        </Footer>
      </Wrapper>
    </Modal>
  );
};
