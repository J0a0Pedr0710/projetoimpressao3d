import { CheckoutPaymentModal } from '@/features/cart/organisms/checkoutPaymentModal';
import { BuyConfirmModal } from '@/features/catalog/organisms/buyConfirmModal';
import { BuyResultModal } from '@/features/catalog/organisms/buyResultModal';
import { EPaymentMethod } from '@/types/enum';

import type { IOrderPaymentFlow } from './types';

export const OrderPaymentFlow = ({ payment, identification }: IOrderPaymentFlow) => (
  <>
    <CheckoutPaymentModal
      isOpen={payment.isPaymentModalOpen}
      onClose={payment.closePaymentModal}
      order={payment.order}
      identification={identification}
      onConfirm={payment.onPaymentMethodConfirmed}
    />
    <BuyConfirmModal
      isOpen={payment.isConfirmModalOpen}
      onClose={payment.closeConfirmModal}
      onEdit={payment.onEdit}
      onFinalize={() => void payment.onFinalize()}
      order={payment.order}
      paymentMethod={payment.pendingPayment?.method ?? EPaymentMethod.CREDIT}
      card={payment.pendingPayment?.card}
    />
    {payment.paymentResult && (
      <BuyResultModal
        isOpen={payment.isResultModalOpen}
        onClose={payment.closeResult}
        result={payment.paymentResult}
      />
    )}
  </>
);
