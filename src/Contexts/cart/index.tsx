import { useCallback, useEffect, useMemo, useState } from 'react';

import type { ICart } from 'models';

import { messages } from '@/assets/messages';
import { CartContext } from '@/constants/contexts';
import { useApp, useAuth } from '@/contexts';
import { cartController } from '@/controllers/cartController';
import type { IProvider } from '@/types/contexts';

export const CartProvider = ({ children }: IProvider) => {
  const { openAlert } = useApp();
  const { token } = useAuth();
  const [cart, setCart] = useState<ICart | null>(null);
  const [isLoadingCart, setIsLoadingCart] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!token) {
      setCart(null);
      return null;
    }

    setIsLoadingCart(true);
    try {
      const response = await cartController.getCart();
      setCart(response.cart);
      return response.cart;
    } catch {
      return null;
    } finally {
      setIsLoadingCart(false);
    }
  }, [token]);

  useEffect(() => {
    void refreshCart();
  }, [refreshCart]);

  const handleError = useCallback(
    (error: unknown) => {
      openAlert(typeof error === 'string' ? error : messages.errors.cartUpdateError, 'error');
      return false;
    },
    [openAlert],
  );

  const addItem = useCallback(
    async (productId: string, quantity: number) => {
      try {
        await cartController.addCart({ productId, quantity });
        await refreshCart();
        return true;
      } catch (error) {
        return handleError(error);
      }
    },
    [refreshCart, handleError],
  );

  const updateItemQuantity = useCallback(
    async (productId: string, quantity: number) => {
      setIsLoadingCart(true);
      try {
        const response = await cartController.updateCartItem({ productId, quantity });
        setCart(response.cart);
        return true;
      } catch (error) {
        return handleError(error);
      } finally {
        setIsLoadingCart(false);
      }
    },
    [handleError],
  );

  const removeItem = useCallback(
    async (productId: string) => {
      setIsLoadingCart(true);
      try {
        const response = await cartController.removeCartItem(productId);
        setCart(response.cart);
        openAlert(messages.success.cartItemRemoved, 'success');
        return true;
      } catch (error) {
        return handleError(error);
      } finally {
        setIsLoadingCart(false);
      }
    },
    [handleError, openAlert],
  );

  const cartCount = useMemo(
    () => cart?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0,
    [cart],
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        cartCount,
        isLoadingCart,
        refreshCart,
        addItem,
        updateItemQuantity,
        removeItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
