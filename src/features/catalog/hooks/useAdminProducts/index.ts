import { useCallback, useEffect, useState } from 'react';

import type { IProduct } from 'models';

import { messages } from '@/assets/messages';
import { useApp } from '@/contexts';
import { productsController } from '@/controllers/productsController';

export const useAdminProducts = () => {
  const { openAlert, setLoading } = useApp();
  const [products, setProducts] = useState<IProduct[]>([]);

  const loadProducts = useCallback(
    (isCurrent: () => boolean = () => true) => {
      setLoading(true);
      return productsController
        .getAdminProducts()
        .then(({ products }) => {
          if (!isCurrent()) return;
          setProducts(products);
        })
        .catch((error) => {
          if (!isCurrent()) return;
          openAlert(typeof error === 'string' ? error : messages.errors.unknownError, 'error');
        })
        .finally(() => {
          if (isCurrent()) setLoading(false);
        });
    },
    [openAlert, setLoading],
  );

  const removeProduct = useCallback(
    (productId: string) => {
      setLoading(true);
      return productsController
        .deleteProduct(productId)
        .then(() => {
          setProducts((current) => current.filter((product) => product.id !== productId));
          openAlert(messages.success.productRemoved, 'success');
        })
        .catch((error) => {
          openAlert(typeof error === 'string' ? error : messages.errors.unknownError, 'error');
        })
        .finally(() => setLoading(false));
    },
    [openAlert, setLoading],
  );

  useEffect(() => {
    let isCurrent = true;
    void loadProducts(() => isCurrent);
    return () => {
      isCurrent = false;
    };
  }, [loadProducts]);

  return { products, removeProduct };
};
