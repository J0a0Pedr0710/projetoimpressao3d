import { useCallback } from 'react';

import { useNavigate } from 'react-router-dom';

import { messages } from '@/assets/messages';
import { useApp, useAuth, useProfile } from '@/contexts';
import { productsController } from '@/controllers/productsController';

export const useFavoriteProduct = () => {
  const navigate = useNavigate();
  const { token } = useAuth();
  const { profile, setProfile } = useProfile();
  const { openAlert, setLoading } = useApp();

  const toggleFavorite = useCallback(
    (productId: string) => {
      if (!token) {
        navigate('/sign-in');
        return;
      }

      const isFavorite = profile.favorites?.includes(productId);
      const request = isFavorite
        ? productsController.unfavoriteProduct(productId)
        : productsController.favoriteProduct(productId);

      setLoading(true);
      request
        .then((updatedProfile) => {
          setProfile({
            ...profile,
            favorites: updatedProfile.favorites ?? [],
          });
          openAlert(
            isFavorite ? messages.success.productUnfavorited : messages.success.productFavorited,
            'success',
          );
        })
        .catch((error) => {
          openAlert(typeof error === 'string' ? error : messages.errors.unknownError, 'error');
        })
        .finally(() => setLoading(false));
    },
    [token, navigate, profile, setProfile, openAlert, setLoading],
  );

  return { toggleFavorite, favorites: profile.favorites ?? [] };
};
