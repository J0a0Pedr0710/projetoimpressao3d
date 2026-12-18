import type { ICartLine } from 'models';

export type ICartItemCard = {
  item: ICartLine;
  disabled?: boolean;
  onChangeQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
};
