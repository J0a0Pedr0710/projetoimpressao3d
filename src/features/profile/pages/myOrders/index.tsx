import { messages } from '@/assets/messages';
import { useProfile } from '@/contexts';
import { useOrderPayment } from '@/features/cart/hooks/useOrderPayment';
import { OrderPaymentFlow } from '@/features/cart/organisms/orderPaymentFlow';
import { useOrders } from '@/features/profile/hooks/useOrders';
import { OrderCard } from '@/features/profile/molecules/orderCard';
import { Button } from '@/features/shared/atoms/button';
import { Icon } from '@/features/shared/atoms/icons';
import { Title } from '@/features/shared/atoms/title';
import { getPayerIdentification } from '@/utils/services/getPayerIdentification';

import {
  Divider,
  MyOrderSummarySectionWrapper,
  MyOrdersSummaryHeader,
  MyOrdersSummaryHeading,
  MyOrdersWrapper,
} from './style';

export const MyOrders = () => {
  const { orders, refresh } = useOrders();
  const { profile } = useProfile();
  const payment = useOrderPayment(() => void refresh());
  const { myOrders } = messages.titles;
  const { viewAll } = messages.texts;

  return (
    <MyOrdersWrapper>
      <MyOrdersSummaryHeader>
        <MyOrdersSummaryHeading>
          <Icon icon="orders" color="primary600" size={6} />
          <Title isBold size="xl">
            {myOrders}
          </Title>
        </MyOrdersSummaryHeading>

        <Button type="button" variant="secondary" onClick={() => {}}>
          {viewAll}
        </Button>
      </MyOrdersSummaryHeader>
      <Divider />

      <MyOrderSummarySectionWrapper>
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} onPay={payment.startPayment} />
        ))}
      </MyOrderSummarySectionWrapper>
      <OrderPaymentFlow payment={payment} identification={getPayerIdentification(profile)} />
    </MyOrdersWrapper>
  );
};
