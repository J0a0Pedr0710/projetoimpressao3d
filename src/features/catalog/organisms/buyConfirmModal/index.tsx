import { messages } from '@/assets/messages';
import { OrderTotals } from '@/features/cart/molecules/orderTotals';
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
  order,
  paymentMethod,
  card,
}: IBuyConfirmModal) => {
  const address = order?.shippingAddress;
  const addressText = address
    ? `${address.street}, ${address.number}${address.complement ? `, ${address.complement}` : ''} - ${address.neighborhood}, ${address.city} - ${address.state}`
    : '';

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

        {order && (
          <Section>
            <SectionTitle>{messages.texts.orderSummary}</SectionTitle>
            {order.items.map((item) => (
              <Row key={item.productId}>
                <Text>
                  {item.quantity}x {item.name}
                </Text>
                <Text>{formatNumberToPrice(item.price * item.quantity)}</Text>
              </Row>
            ))}
            {order.shipping && (
              <Text size="sm" textColor="neutral600">
                {order.shipping.companyName
                  ? `${order.shipping.companyName} · ${order.shipping.serviceName}`
                  : order.shipping.serviceName}
                {order.shipping.deliveryTime != null &&
                  ` · ${messages.texts.deliveryTime(order.shipping.deliveryTime)}`}
              </Text>
            )}
            <OrderTotals
              subtotal={order.subtotal}
              shippingCost={order.shippingCost}
              total={order.total}
            />
          </Section>
        )}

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
          {card && (
            <>
              {card.lastFourDigits && <Text size="sm">**** **** **** {card.lastFourDigits}</Text>}
              <Text size="sm">
                {card.installments}x {formatNumberToPrice(card.installmentAmount)}
                {card.totalAmount !== order?.total &&
                  ` (${messages.texts.total}: ${formatNumberToPrice(card.totalAmount)})`}
              </Text>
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
