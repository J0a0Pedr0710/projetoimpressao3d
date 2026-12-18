import { messages } from '@/assets/messages';
import { Button } from '@/features/shared/atoms/button';
import { Text } from '@/features/shared/atoms/text';
import { formatDate } from '@/utils/format/formatDate';
import { formatNumberToPrice } from '@/utils/format/formatPrice';

import {
  OrderCardBadges,
  OrderCardHeader,
  OrderCardItem,
  OrderCardItemImg,
  OrderCardItems,
  OrderCardSummary,
  OrderCardWrapper,
  StatusBadge,
} from './style';
import type { IOrderCardProps } from './types';

const canPay = (order: IOrderCardProps['order']) =>
  order.paymentStatus === 'rejected' ||
  order.paymentStatus === 'canceled' ||
  (order.paymentStatus === 'pending' && !order.payment.id);

export const OrderCard = ({ order, onPay }: IOrderCardProps) => {
  const { paymentStatusLabels, fulfillmentStatusLabels } = messages.texts;
  const showFulfillment = order.paymentStatus === 'paid';
  const isAwaitingPayment = order.paymentStatus === 'pending' && Boolean(order.payment.ticketUrl);

  return (
    <OrderCardWrapper>
      <OrderCardHeader>
        <Text size="sm" textColor="neutral500">
          {formatDate({ dateString: order.created_at, hasHours: false })}
        </Text>
        <OrderCardBadges>
          <StatusBadge $status={order.paymentStatus}>
            {paymentStatusLabels[order.paymentStatus]}
          </StatusBadge>
          {showFulfillment && (
            <StatusBadge $status="neutral">
              {fulfillmentStatusLabels[order.fulfillmentStatus]}
            </StatusBadge>
          )}
        </OrderCardBadges>
      </OrderCardHeader>

      <OrderCardItems>
        {order.items.map((item) => (
          <OrderCardItem key={item.productId}>
            {item.imgUrl && <OrderCardItemImg src={item.imgUrl} alt={item.name} />}
            <Text size="sm">
              {item.name} x{item.quantity}
            </Text>
          </OrderCardItem>
        ))}
      </OrderCardItems>

      {order.payment.requiresReview && (
        <Text size="sm" textColor="warning">
          {messages.texts.paymentUnderReview}
        </Text>
      )}

      {isAwaitingPayment && order.payment.ticketUrl && (
        <a href={order.payment.ticketUrl} target="_blank" rel="noreferrer">
          <Text size="sm">{messages.texts.viewPaymentDetails}</Text>
        </a>
      )}

      <OrderCardSummary>
        {order.shipping && (
          <Text size="sm">
            {messages.texts.subtotal}: {formatNumberToPrice(order.subtotal)} ·{' '}
            {messages.texts.shippingCost} ({order.shipping.serviceName}):{' '}
            {formatNumberToPrice(order.shippingCost)}
          </Text>
        )}
        {order.payment.installments && order.payment.installments > 1 && (
          <Text size="sm">
            {order.payment.installments}x · {messages.texts.creditCard}
          </Text>
        )}
        <Text isBold>{formatNumberToPrice(order.total)}</Text>
        {onPay && canPay(order) && (
          <Button type="button" variant="secondary" onClick={() => onPay(order)}>
            {order.payment.id ? messages.texts.retryPayment : messages.texts.payNow}
          </Button>
        )}
      </OrderCardSummary>
    </OrderCardWrapper>
  );
};
