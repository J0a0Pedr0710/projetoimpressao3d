import type { ICreateOrderAddress } from 'props';
import type { EPaymentMethod } from '@/types/enum';

export type IBuyPaymentModal = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (method: EPaymentMethod, cardData?: ICardData) => void;
  productName: string;
  quantity: number;
  unitPrice: number;
  address: ICreateOrderAddress | null;
};

export type ICardData = {
  cardName: string;
  cardNumber: string;
  cardExpiration: string;
  cardCvv: string;
  mpToken?: string;
  paymentMethodId?: string;
};
