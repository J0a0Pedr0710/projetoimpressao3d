import type { IProduct } from 'models';

export type IProductCard = {
  product: IProduct;
  onOpen: (productId: string) => void;
};
