import { useState } from 'react';
import { toPattern } from 'vanilla-masker';

import { messages } from '@/assets/messages';
import { Button } from '@/features/shared/atoms/button';
import { Icon } from '@/features/shared/atoms/icons';
import { Modal } from '@/features/shared/atoms/modal';
import { Text } from '@/features/shared/atoms/text';
import { Title } from '@/features/shared/atoms/title';
import { Input } from '@/features/shared/molecules/input';
import { EPaymentMethod } from '@/types/enum';
import { formatNumberToPrice } from '@/utils/format/formatPrice';

import {
  CloseButton,
  Footer,
  Header,
  PaymentFields,
  PaymentInfo,
  PaymentMethodButton,
  PaymentMethodSelector,
  Summary,
  SummaryRow,
  Wrapper,
} from './style';
import type { ICardData, IBuyPaymentModal } from './types';

const PAYMENT_METHODS = [
  { method: EPaymentMethod.CREDIT, label: messages.texts.creditCard },
  { method: EPaymentMethod.DEBIT, label: messages.texts.debitCard },
  { method: EPaymentMethod.PIX, label: messages.texts.pix },
  { method: EPaymentMethod.BOLETO, label: messages.texts.boleto },
];

export const BuyPaymentModal = ({
  isOpen,
  onClose,
  onConfirm,
  productName,
  quantity,
  unitPrice,
  address,
}: IBuyPaymentModal) => {
  const [selectedMethod, setSelectedMethod] = useState<EPaymentMethod>(EPaymentMethod.CREDIT);
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiration, setCardExpiration] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [paymentError, setPaymentError] = useState('');

  const addressText = address
    ? `${address.street}, ${address.number}${address.complement ? `, ${address.complement}` : ''} - ${address.neighborhood}, ${address.city} - ${address.state}`
    : '';

  const isCard =
    selectedMethod === EPaymentMethod.CREDIT || selectedMethod === EPaymentMethod.DEBIT;

  const confirm = () => {
    if (isCard) {
      if (
        cardName.trim().length < 3 ||
        cardNumber.replace(/\D/g, '').length !== 16 ||
        !/^(\d{2})\/(\d{2})$/.test(cardExpiration) ||
        cardCvv.length !== 3
      ) {
        setPaymentError('Preencha os dados do cartão corretamente.');
        return;
      }
      const cardData: ICardData = { cardName, cardNumber, cardExpiration, cardCvv };
      setPaymentError('');
      onConfirm(selectedMethod, cardData);
      return;
    }
    setPaymentError('');
    onConfirm(selectedMethod);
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

        <Summary>
          <SummaryRow>
            <Text isBold>{productName}</Text>
            <Text>{quantity}x</Text>
          </SummaryRow>
          {addressText && <Text size="sm">{addressText}</Text>}
          <SummaryRow>
            <Text isBold>{messages.texts.total}</Text>
            <Text isBold>{formatNumberToPrice(unitPrice * quantity)}</Text>
          </SummaryRow>
        </Summary>

        <PaymentMethodSelector>
          {PAYMENT_METHODS.map(({ method, label }) => (
            <PaymentMethodButton
              key={method}
              type="button"
              $isSelected={selectedMethod === method}
              onClick={() => {
                setSelectedMethod(method);
                setPaymentError('');
              }}
            >
              {label}
            </PaymentMethodButton>
          ))}
        </PaymentMethodSelector>

        {isCard && (
          <PaymentFields>
            <Input
              label={messages.texts.cardName}
              isFullWidth
              isRequired
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              autoComplete="cc-name"
            />
            <Input
              label={messages.texts.cardNumber}
              isFullWidth
              isRequired
              value={cardNumber}
              mask={(value) => toPattern(value, '9999 9999 9999 9999')}
              onChange={(e) => setCardNumber(e.target.value)}
              inputMode="numeric"
              autoComplete="cc-number"
            />
            <Input
              label={messages.texts.cardExpiration}
              isFullWidth
              isRequired
              value={cardExpiration}
              mask={(value) => toPattern(value, '99/99')}
              onChange={(e) => setCardExpiration(e.target.value)}
              inputMode="numeric"
              autoComplete="cc-exp"
            />
            <Input
              label={messages.texts.cardCvv}
              isFullWidth
              isRequired
              value={cardCvv}
              mask={(value) => toPattern(value, '999')}
              onChange={(e) => setCardCvv(e.target.value)}
              inputMode="numeric"
              autoComplete="cc-csc"
            />
          </PaymentFields>
        )}

        {selectedMethod === EPaymentMethod.PIX && (
          <PaymentInfo>
            <Text size="sm">{messages.texts.pixInfo}</Text>
          </PaymentInfo>
        )}

        {selectedMethod === EPaymentMethod.BOLETO && (
          <PaymentInfo>
            <Text size="sm">{messages.texts.boletoInfo}</Text>
          </PaymentInfo>
        )}

        {paymentError && <Text textColor="error">{paymentError}</Text>}

        <Footer>
          <Button type="button" variant="secondary" onClick={onClose}>
            {messages.texts.cancel}
          </Button>
          <Button type="button" onClick={confirm}>
            {messages.texts.reviewOrder}
          </Button>
        </Footer>
      </Wrapper>
    </Modal>
  );
};
