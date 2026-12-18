import type { IInstallmentOption } from 'models';

export type ICardPaymentForm = {
  cardholderName: string;
  onChangeCardholderName: (value: string) => void;
  installmentOptions: IInstallmentOption[];
  installments: number | null;
  onChangeInstallments: (installments: number) => void;
  isLoadingInstallments: boolean;
  showInstallments: boolean;
  isReady: boolean;
  error: string | null;
};
