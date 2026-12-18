import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { messages } from '@/assets/messages';
import { useApp, useAuth, useCart } from '@/contexts';

type IBuyForm = {
  quantity: string;
};

export const useBuyProduct = (productId: string) => {
  const navigate = useNavigate();
  const { token } = useAuth();
  const { openAlert, setLoading } = useApp();
  const { addItem } = useCart();
  const { control, handleSubmit, setValue, watch } = useForm<IBuyForm>({
    defaultValues: { quantity: '1' },
  });

  const requireAuth = () => {
    if (token) return true;
    navigate('/sign-in');
    return false;
  };

  const addAndGoToCart = async (quantity: number, successMessage?: string) => {
    setLoading(true);
    try {
      const added = await addItem(productId, quantity);
      if (!added) return;
      if (successMessage) openAlert(successMessage, 'success');
      navigate('/cart');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = () => {
    if (!requireAuth()) return;

    const quantity = Number(watch('quantity'));
    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      openAlert(messages.errors.invalidValue, 'error');
      return;
    }

    void addAndGoToCart(quantity, messages.success.productAddedToCart);
  };

  const onBuy = handleSubmit((data) => {
    if (!requireAuth()) return;

    const quantity = Number(data.quantity);
    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      openAlert(messages.errors.invalidValue, 'error');
      return;
    }

    void addAndGoToCart(quantity);
  });

  return { control, setValue, addToCart, onBuy };
};
