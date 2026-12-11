import { useParams } from 'react-router-dom';

import { messages } from '@/assets/messages';
import { useBuyProduct } from '@/features/catalog/hooks/useBuyProduct';
import { useFavoriteProduct } from '@/features/catalog/hooks/useFavoriteProduct';
import { useProduct } from '@/features/catalog/hooks/useProduct';
import { BuyAddressModal } from '@/features/catalog/organisms/buyAddressModal';
import { BuyBillingModal } from '@/features/catalog/organisms/buyBillingModal';
import { BuyConfirmModal } from '@/features/catalog/organisms/buyConfirmModal';
import { BuyPaymentModal } from '@/features/catalog/organisms/buyPaymentModal';
import { BuyResultModal } from '@/features/catalog/organisms/buyResultModal';
import { Button } from '@/features/shared/atoms/button';
import { Text } from '@/features/shared/atoms/text';
import { Title } from '@/features/shared/atoms/title';
import { ControlInput } from '@/features/shared/molecules/controlInput';
import { formatNumberToPrice } from '@/utils/format/formatPrice';

import { ProductPageActions, ProductPageImg, ProductPageWrapper } from './style';

export const ProductPage = () => {
  const { productId = '' } = useParams();
  const { product } = useProduct(productId);
  const { toggleFavorite, favorites } = useFavoriteProduct();
  const {
    control,
    addToCart,
    onBuy,
    isAddressModalOpen,
    setIsAddressModalOpen,
    addressControl,
    addressErrors,
    disableFields,
    onSubmitAddressAndBuy,
    billingControl,
    billingErrors,
    billingDisableFields,
    isBillingModalOpen,
    setIsBillingModalOpen,
    onSubmitBillingAddress,
    isPaymentModalOpen,
    setIsPaymentModalOpen,
    isConfirmModalOpen,
    setIsConfirmModalOpen,
    pendingQuantity,
    pendingAddress,
    pendingPaymentMethod,
    pendingCardData,
    onConfirmPayment,
    onEditOrder,
    onFinalizeOrder,
    paymentResult,
    isResultModalOpen,
    setIsResultModalOpen,
  } = useBuyProduct(productId, product?.price ?? 0);
  const { favorite, unfavorite, addToCart: addToCartLabel, buy } = messages.texts;

  if (!product) return null;

  const isFavorite = favorites.includes(product.id);

  return (
    <ProductPageWrapper>
      {product.imgUrl && <ProductPageImg src={product.imgUrl} alt={product.name} />}
      <Title isBold size="xl">
        {product.name}
      </Title>
      <Text>{product.description}</Text>
      <Text isBold>{formatNumberToPrice(product.price)}</Text>

      <ProductPageActions>
        <Button type="button" variant="secondary" onClick={() => toggleFavorite(product.id)}>
          {isFavorite ? unfavorite : favorite}
        </Button>
        <Button type="button" variant="secondary" onClick={addToCart}>
          {addToCartLabel}
        </Button>
      </ProductPageActions>

      <form onSubmit={onBuy}>
        <ControlInput
          name="quantity"
          control={control}
          label={messages.label.quantity}
          isFullWidth
        />
        <Button type="submit">{buy}</Button>
      </form>

      <BuyAddressModal
        isOpen={isAddressModalOpen}
        onClose={() => setIsAddressModalOpen(false)}
        onSubmit={onSubmitAddressAndBuy}
        control={addressControl}
        errors={addressErrors}
        disableFields={disableFields}
      />
      <BuyBillingModal
        isOpen={isBillingModalOpen}
        onClose={() => setIsBillingModalOpen(false)}
        onSubmit={onSubmitBillingAddress}
        control={billingControl}
        errors={billingErrors}
        disableFields={billingDisableFields}
      />
      <BuyPaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onConfirm={onConfirmPayment}
        productName={product.name}
        quantity={pendingQuantity}
        unitPrice={product.price}
        address={pendingAddress}
      />
      <BuyConfirmModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onEdit={onEditOrder}
        onFinalize={onFinalizeOrder}
        productName={product.name}
        quantity={pendingQuantity}
        unitPrice={product.price}
        address={pendingAddress}
        paymentMethod={pendingPaymentMethod}
        cardData={pendingCardData}
      />
      {paymentResult && (
        <BuyResultModal
          isOpen={isResultModalOpen}
          onClose={() => setIsResultModalOpen(false)}
          result={paymentResult}
        />
      )}
    </ProductPageWrapper>
  );
};
