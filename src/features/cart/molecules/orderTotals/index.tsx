import { messages } from '@/assets/messages';
import { Text } from '@/features/shared/atoms/text';
import { formatNumberToPrice } from '@/utils/format/formatPrice';

import { TotalsRow, TotalsWrapper } from './style';
import type { IOrderTotals } from './types';

export const OrderTotals = ({ subtotal, shippingCost, total }: IOrderTotals) => {
  const {
    subtotal: subtotalLabel,
    shippingCost: shippingLabel,
    total: totalLabel,
    toCalculate,
  } = messages.texts;

  return (
    <TotalsWrapper>
      <TotalsRow>
        <Text>{subtotalLabel}</Text>
        <Text>{formatNumberToPrice(subtotal)}</Text>
      </TotalsRow>
      <TotalsRow>
        <Text>{shippingLabel}</Text>
        <Text>{shippingCost == null ? toCalculate : formatNumberToPrice(shippingCost)}</Text>
      </TotalsRow>
      <TotalsRow $isTotal>
        <Text isBold>{totalLabel}</Text>
        <Text isBold data-testid="order-total">
          {formatNumberToPrice(total)}
        </Text>
      </TotalsRow>
    </TotalsWrapper>
  );
};
