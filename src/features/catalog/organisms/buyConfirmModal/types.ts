import type { IOrder } from 'models';

import type { ICardPaymentData } from '@/features/cart/hooks/useCardForm';
import type { EPaymentMethod } from '@/types/enum';

export type IBuyConfirmModal = {
  isOpen: boolean;
  onClose: () => void;
  onEdit: () => void;
  onFinalize: () => void;
  order: IOrder | null;
  paymentMethod: EPaymentMethod;
  card?: ICardPaymentData;
};
