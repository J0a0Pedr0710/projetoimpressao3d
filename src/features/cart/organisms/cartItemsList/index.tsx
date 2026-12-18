import { CartItemCard } from '@/features/cart/molecules/cartItemCard';

import { CartItemsListWrapper } from './style';
import type { ICartItemsList } from './types';

export const CartItemsList = ({ items, disabled, onChangeQuantity, onRemove }: ICartItemsList) => (
  <CartItemsListWrapper>
    {items.map((item) => (
      <CartItemCard
        key={item.productId}
        item={item}
        disabled={disabled}
        onChangeQuantity={onChangeQuantity}
        onRemove={onRemove}
      />
    ))}
  </CartItemsListWrapper>
);
