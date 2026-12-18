import { messages } from '@/assets/messages';
import { Text } from '@/features/shared/atoms/text';
import { formatNumberToPrice } from '@/utils/format/formatPrice';

import {
  CartItemActions,
  CartItemImg,
  CartItemInfo,
  CartItemWrapper,
  QuantityButton,
  QuantityControl,
  RemoveButton,
} from './style';
import type { ICartItemCard } from './types';

export const CartItemCard = ({ item, disabled, onChangeQuantity, onRemove }: ICartItemCard) => {
  const { increaseQuantity, decreaseQuantity, remove, unavailable, unitPrice } = messages.texts;

  return (
    <CartItemWrapper $unavailable={!item.available} data-testid={`cart-item-${item.productId}`}>
      {item.imgUrl ? <CartItemImg src={item.imgUrl} alt={item.name} /> : <span />}

      <CartItemInfo>
        <Text isBold>{item.name}</Text>
        <Text size="sm" textColor="neutral600">
          {unitPrice}: {formatNumberToPrice(item.unitPrice)}
        </Text>
        {!item.available && (
          <Text size="sm" textColor="error" isBold>
            {unavailable}
          </Text>
        )}
      </CartItemInfo>

      <CartItemActions>
        <QuantityControl>
          <QuantityButton
            type="button"
            aria-label={decreaseQuantity}
            disabled={disabled || item.quantity <= 1 || !item.available}
            onClick={() => onChangeQuantity(item.productId, item.quantity - 1)}
          >
            −
          </QuantityButton>
          <Text isBold aria-live="polite">
            {item.quantity}
          </Text>
            <QuantityButton
              type="button"
              aria-label={increaseQuantity}
              disabled={disabled || !item.available}
              onClick={() => onChangeQuantity(item.productId, item.quantity + 1)}
            >
              +
            </QuantityButton>
        </QuantityControl>
        <Text isBold>{formatNumberToPrice(item.lineTotal)}</Text>
        <RemoveButton type="button" disabled={disabled} onClick={() => onRemove(item.productId)}>
          {remove}
        </RemoveButton>
      </CartItemActions>
    </CartItemWrapper>
  );
};
