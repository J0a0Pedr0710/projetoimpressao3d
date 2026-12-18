import { useNavigate } from 'react-router-dom';

import { messages } from '@/assets/messages';
import { useCart } from '@/contexts';
import { Icon } from '@/features/shared/atoms/icons';

import { Badge, CartContainer } from './style';

export const CartMenu = () => {
  const navigate = useNavigate();
  const { cartCount } = useCart();

  const cartLength = cartCount > 10 ? '10+' : cartCount.toString();

  return (
    <button
      type="button"
      data-testid="cart-button"
      aria-label={messages.titles.cart}
      onClick={() => navigate('/cart')}
    >
      <CartContainer>
        <Icon icon="cart" color="primary600" />
        {cartCount > 0 && <Badge>{cartLength}</Badge>}
      </CartContainer>
    </button>
  );
};
