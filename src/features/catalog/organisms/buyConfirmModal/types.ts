import type { ICreateOrderAddress } from 'props';

import type { ICardData } from '@/features/catalog/organisms/buyPaymentModal/types';
import type { EPaymentMethod } from '@/types/enum';

export type IBuyConfirmModal = {
  isOpen: boolean;
  onClose: () => void;
  onEdit: () => void;
  onFinalize: () => void;
  productName: string;
  quantity: number;
  unitPrice: number;
  address: ICreateOrderAddress | null;
  paymentMethod: EPaymentMethod;
  cardData?: ICardData;
};
