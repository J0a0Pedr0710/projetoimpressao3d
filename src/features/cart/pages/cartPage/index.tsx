import { useRef } from 'react';

import type { ICreateOrderAddress } from 'props';
import { useNavigate } from 'react-router-dom';

import { messages } from '@/assets/messages';
import { useBillingAddress, useProfile } from '@/contexts';
import { useCartPage } from '@/features/cart/hooks/useCartPage';
import { useCheckoutAddresses } from '@/features/cart/hooks/useCheckoutAddresses';
import { useOrderPayment } from '@/features/cart/hooks/useOrderPayment';
import { OrderTotals } from '@/features/cart/molecules/orderTotals';
import { CartItemsList } from '@/features/cart/organisms/cartItemsList';
import { OrderPaymentFlow } from '@/features/cart/organisms/orderPaymentFlow';
import { ShippingCalculator } from '@/features/cart/organisms/shippingCalculator';
import { BuyAddressModal } from '@/features/catalog/organisms/buyAddressModal';
import { BuyBillingModal } from '@/features/catalog/organisms/buyBillingModal';
import { Button } from '@/features/shared/atoms/button';
import { Text } from '@/features/shared/atoms/text';
import { Title } from '@/features/shared/atoms/title';
import { getPayerIdentification } from '@/utils/services/getPayerIdentification';

import { CartAside, CartMain, CartPageWrapper, EmptyCart } from './style';

export const CartPage = () => {
  const navigate = useNavigate();
  const { profile } = useProfile();
  const { billingAddresses } = useBillingAddress();
  const savedDeliveryAddress = useRef<ICreateOrderAddress | null>(null);
  const payment = useOrderPayment(() => navigate('/profile/my-orders'));
  const cartPage = useCartPage({ onOrderCreated: payment.startPayment });

  const continueCheckout = () => {
    void cartPage.startCheckout().then((next) => {
      if (next === 'address') addresses.openAddressModal();
      if (next === 'billing') addresses.openBillingModal();
    });
  };

  const createOrderWith = (address: ICreateOrderAddress | null) => {
    const target = address ?? (cartPage.deliveryAddress as ICreateOrderAddress | null);
    if (target) void cartPage.createOrder(target);
  };

  const addresses = useCheckoutAddresses({
    requiredCep: cartPage.quotedCep,
    onDeliveryAddressSaved: (address) => {
      savedDeliveryAddress.current = address;
      if (billingAddresses.length === 0) {
        addresses.openBillingModal();
        return;
      }
      createOrderWith(address);
    },
    onBillingAddressSaved: () => createOrderWith(savedDeliveryAddress.current),
  });

  const { cart } = cartPage;

  return (
    <>
      {!cartPage.hasItems ? (
        <EmptyCart>
          <Title isBold size="xl">
            {messages.titles.cart}
          </Title>
          <Text>{messages.texts.emptyCart}</Text>
          <Button type="button" onClick={() => navigate('/')}>
            {messages.texts.continueShopping}
          </Button>
        </EmptyCart>
      ) : (
        <CartPageWrapper>
          <CartMain>
            <Title isBold size="xl">
              {messages.titles.cart}
            </Title>
            <CartItemsList
              items={cart?.items ?? []}
              disabled={cartPage.isLoadingCart}
              onChangeQuantity={cartPage.changeQuantity}
              onRemove={cartPage.removeItem}
            />
            {cart?.hasUnavailableItems && (
              <Text size="sm" textColor="error" role="alert">
                {messages.errors.cartHasUnavailableItems}
              </Text>
            )}
          </CartMain>

          <CartAside>
            <ShippingCalculator
              cep={cartPage.cep}
              onChangeCep={cartPage.setCep}
              onCalculate={() => void cartPage.quoteShipping()}
              isLoading={cartPage.isQuoting}
              error={cartPage.shippingError}
              options={cartPage.shippingOptions}
              selectedServiceId={cartPage.selectedServiceId}
              onSelect={cartPage.setSelectedServiceId}
            />
            <OrderTotals
              subtotal={cartPage.subtotal}
              shippingCost={cartPage.selectedShipping?.price ?? null}
              total={cartPage.total}
            />
            <Button
              type="button"
              isFullWidth
              onClick={continueCheckout}
              disabled={!cartPage.selectedShipping || Boolean(cart?.hasUnavailableItems)}
            >
              {messages.texts.checkout}
            </Button>
          </CartAside>
        </CartPageWrapper>
      )}

      <BuyAddressModal
        isOpen={addresses.isAddressModalOpen}
        onClose={addresses.closeAddressModal}
        onSubmit={addresses.onSubmitAddress}
        control={addresses.addressControl}
        errors={addresses.addressErrors}
        disableFields={addresses.disableFields}
      />
      <BuyBillingModal
        isOpen={addresses.isBillingModalOpen}
        onClose={addresses.closeBillingModal}
        onSubmit={addresses.onSubmitBillingAddress}
        control={addresses.billingControl}
        errors={addresses.billingErrors}
        disableFields={addresses.billingDisableFields}
      />
      <OrderPaymentFlow payment={payment} identification={getPayerIdentification(profile)} />
    </>
  );
};
