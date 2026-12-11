import { messages } from '@/assets/messages';
import { Button } from '@/features/shared/atoms/button';
import { Icon } from '@/features/shared/atoms/icons';
import { Modal } from '@/features/shared/atoms/modal';
import { Text } from '@/features/shared/atoms/text';
import { Title } from '@/features/shared/atoms/title';
import { EPaymentMethod } from '@/types/enum';
import { formatNumberToPrice } from '@/utils/format/formatPrice';

import { CloseButton, Footer, Header, Row, Section, SectionTitle, Wrapper } from './style';
import type { IBuyConfirmModal } from './types';

const PAYMENT_METHOD_LABELS: Record<EPaymentMethod, string> = {
  [EPaymentMethod.CREDIT]: messages.texts.creditCard,
  [EPaymentMethod.DEBIT]: messages.texts.debitCard,
  [EPaymentMethod.PIX]: messages.texts.pix,
  [EPaymentMethod.BOLETO]: messages.texts.boleto,
};

export const BuyConfirmModal = ({
  isOpen,
  onClose,
  onEdit,
  onFinalize,
  productName,
  quantity,
  unitPrice,
  address,
  paymentMethod,
  cardData,
}: IBuyConfirmModal) => {
  const addressText = address
    ? `${address.street}, ${address.number}${address.complement ? `, ${address.complement}` : ''} - ${address.neighborhood}, ${address.city} - ${address.state}`
    : '';

  const isCard =
    paymentMethod === EPaymentMethod.CREDIT || paymentMethod === EPaymentMethod.DEBIT;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <Wrapper>
        <Header>
          <Title size="2xl" isBold>
            {messages.texts.reviewOrder}
          </Title>
          <CloseButton type="button" onClick={onClose} aria-label={messages.texts.cancel}>
            <Icon icon="x" color="neutral900" />
          </CloseButton>
        </Header>

        <Section>
          <SectionTitle>{messages.texts.orderSummary}</SectionTitle>
          <Row>
            <Text isBold>{productName}</Text>
            <Text>{quantity}x</Text>
          </Row>
          <Row>
            <Text size="sm">{messages.texts.unitPrice}</Text>
            <Text size="sm">{formatNumberToPrice(unitPrice)}</Text>
          </Row>
          <Row>
            <Text isBold>{messages.texts.total}</Text>
            <Text isBold>{formatNumberToPrice(unitPrice * quantity)}</Text>
          </Row>
        </Section>

        {addressText && (
          <Section>
            <SectionTitle>{messages.texts.deliveryAddress}</SectionTitle>
            <Text size="sm">{addressText}</Text>
            <Text size="sm">{address?.cep}</Text>
          </Section>
        )}

        <Section>
          <SectionTitle>{messages.texts.paymentMethod}</SectionTitle>
          <Text>{PAYMENT_METHOD_LABELS[paymentMethod]}</Text>
          {isCard && cardData && (
            <>
              <Text size="sm">{cardData.cardName}</Text>
              <Text size="sm">
                **** **** **** {cardData.cardNumber.replace(/\D/g, '').slice(-4)}
              </Text>
              <Text size="sm">{messages.texts.cardExpiration}: {cardData.cardExpiration}</Text>
            </>
          )}
        </Section>

        <Footer>
          <Button type="button" variant="secondary" onClick={onEdit}>
            {messages.texts.editOrder}
          </Button>
          <Button type="button" onClick={onFinalize}>
            {messages.texts.confirmPurchase}
          </Button>
        </Footer>
      </Wrapper>
    </Modal>
  );
};
