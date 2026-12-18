import type { IOrder } from 'models';

import type { ICardPaymentData } from '@/features/cart/hooks/useCardForm';
import type { EPaymentMethod } from '@/types/enum';

export type ICheckoutPaymentModal = {
  isOpen: boolean;
  onClose: () => void;
  order: IOrder | null;
  identification: { type: string; number: string } | null;
  onConfirm: (method: EPaymentMethod, card?: ICardPaymentData) => void;
};
