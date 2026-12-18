import { useCallback, useEffect, useState } from 'react';

import type { IProduct } from 'models';

import { messages } from '@/assets/messages';
import { useApp } from '@/contexts';
import { productsController } from '@/controllers/productsController';

const mapProduct = (product: IProduct): IProduct => ({
  id: product.id,
  name: product.name,
  description: product.description,
  price: product.price,
  imgUrl: product.imgUrl,
  active: product.active,
  created_at: product.created_at,
});

export const useProducts = () => {
  const { openAlert, setLoading } = useApp();
  const [products, setProducts] = useState<IProduct[]>([]);

  const loadProducts = useCallback(
    (isCurrent: () => boolean = () => true) => {
      setLoading(true);
      return productsController
        .getProducts()
        .then(({ products }) => {
          if (!isCurrent()) return;
          setProducts(products.map(mapProduct));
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

  useEffect(() => {
    let isCurrent = true;
    void loadProducts(() => isCurrent);
    return () => {
      isCurrent = false;
    };
  }, [loadProducts]);

  return { products };
};
