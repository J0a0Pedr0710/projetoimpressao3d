import { useParams } from 'react-router-dom';

import { messages } from '@/assets/messages';
import { useBuyProduct } from '@/features/catalog/hooks/useBuyProduct';
import { useFavoriteProduct } from '@/features/catalog/hooks/useFavoriteProduct';
import { useProduct } from '@/features/catalog/hooks/useProduct';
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
  const { control, addToCart, onBuy } = useBuyProduct(productId);
  const { favorite, unfavorite, addToCart: addToCartLabel, buyNow } = messages.texts;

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
          label={messages.labels.quantity}
          type="number"
          min={1}
          step={1}
          isFullWidth
        />
        <Button type="submit">{buyNow}</Button>
      </form>
    </ProductPageWrapper>
  );
};
