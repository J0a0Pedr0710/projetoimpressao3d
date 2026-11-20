import { Text } from '@/features/shared/atoms/text';
import { Title } from '@/features/shared/atoms/title';
import { formatNumberToPrice } from '@/utils/format/formatPrice';

import { ProductCardImg, ProductCardWrapper } from './style';
import type { IProductCard } from './types';

export const ProductCard = ({ product, onOpen }: IProductCard) => (
  <ProductCardWrapper type="button" onClick={() => onOpen(product.id)}>
    {product.imgUrl && <ProductCardImg src={product.imgUrl} alt={product.name} />}
    <Title isBold size="lg">
      {product.name}
    </Title>
    <Text size="sm">{product.description}</Text>
    <Text isBold>{formatNumberToPrice(product.price)}</Text>
  </ProductCardWrapper>
);
