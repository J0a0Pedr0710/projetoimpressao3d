import { useCallback, useEffect, useState } from 'react';

import type { IProduct } from 'models';

import { messages } from '@/assets/messages';
import { useApp } from '@/contexts';
import { productsController } from '@/controllers/productsController';

export const useProduct = (productId?: string) => {
  const { openAlert, setLoading } = useApp();
  const [product, setProduct] = useState<IProduct | null>(null);

  const loadProduct = useCallback(
    (isCurrent: () => boolean = () => true) => {
      if (!productId) return Promise.resolve();

      setLoading(true);
      return productsController
        .getProduct(productId)
        .then(({ product }) => {
          if (!isCurrent()) return;
          setProduct({
            id: product.id,
            name: product.name,
            description: product.description,
            price: product.price,
            imgUrl: product.imgUrl,
            active: product.active,
            created_at: product.created_at,
          });
        })
        .catch((error) => {
          if (!isCurrent()) return;
          setProduct(null);
          openAlert(typeof error === 'string' ? error : messages.errors.unknownError, 'error');
        })
        .finally(() => {
          if (isCurrent()) setLoading(false);
        });
    },
    [productId, openAlert, setLoading],
  );

  useEffect(() => {
    let isCurrent = true;
    void loadProduct(() => isCurrent);
    return () => {
      isCurrent = false;
    };
  }, [loadProduct]);

  return { product, reloadProduct: loadProduct };
};
