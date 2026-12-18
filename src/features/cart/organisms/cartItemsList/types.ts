import type { ICartLine } from 'models';

export type ICartItemsList = {
  items: ICartLine[];
  disabled?: boolean;
  onChangeQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
};
