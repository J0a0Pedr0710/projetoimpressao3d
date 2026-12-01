import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { messages } from '@/assets/messages';
import { useApp, useAuth, useProfile } from '@/contexts';
import { cartController } from '@/controllers/cartController';
import { productsController } from '@/controllers/productsController';

type IBuyForm = {
  quantity: string;
};

export const useBuyProduct = (productId: string) => {
  const navigate = useNavigate();
  const { token } = useAuth();
  const { profile } = useProfile();
  const { openAlert, setLoading } = useApp();
  const { control, handleSubmit } = useForm<IBuyForm>({ defaultValues: { quantity: '1' } });

  const requireAuth = () => {
    if (token) return true;
    navigate('/sign-in');
    return false;
  };

  const addToCart = () => {
    if (!requireAuth()) return;

    setLoading(true);
    cartController
      .addCart({ productId, quantity: 1 })
      .then(() => {
        openAlert(messages.success.productAddedToCart, 'success');
        navigate('/cart');
      })
      .catch((error) => {
        openAlert(typeof error === 'string' ? error : messages.error.unknownError, 'error');
      })
      .finally(() => setLoading(false));
  };

  const onBuy = handleSubmit((data) => {
    if (!requireAuth()) return;

    const address = profile.address;
    if (!address?.cep || !address.street || !address.number) {
      openAlert(messages.error.invalidValue, 'error');
      navigate('/profile/addAddress');
      return;
    }

    const quantity = Number(data.quantity);
    if (!Number.isInteger(quantity) || quantity < 1) {
      openAlert(messages.error.invalidValue, 'error');
      return;
    }

    setLoading(true);
    productsController
      .buyProduct(productId, {
        quantity,
        address: {
          cep: address.cep,
          street: address.street,
          number: address.number,
          complement: address.complement,
          neighborhood: address.neighborhood,
          city: address.city,
          state: address.state,
        },
      })
      .then(() => {
        openAlert(messages.success.orderCreated, 'success');
        navigate('/profile/my-orders');
      })
      .catch((error) => {
        openAlert(typeof error === 'string' ? error : messages.error.unknownError, 'error');
      })
      .finally(() => setLoading(false));
  });

  return { control, addToCart, onBuy };
};
