import type { useOrderPayment } from '@/features/cart/hooks/useOrderPayment';

export type IOrderPaymentFlow = {
  payment: ReturnType<typeof useOrderPayment>;
  identification: { type: string; number: string } | null;
};
