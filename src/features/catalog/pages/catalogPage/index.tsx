import { useNavigate } from 'react-router-dom';

import { messages } from '@/assets/messages';
import { useProducts } from '@/features/catalog/hooks/useProducts';
import { ProductCard } from '@/features/catalog/molecules/productCard';
import { Title } from '@/features/shared/atoms/title';

import { CatalogGrid, CatalogWrapper } from './style';

export const CatalogPage = () => {
  const navigate = useNavigate();
  const { products } = useProducts();
  const { catalog } = messages.titles;

  return (
    <CatalogWrapper>
      <Title isBold size="xl">
        {catalog}
      </Title>
      <CatalogGrid>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onOpen={(productId) => navigate(`/products/${productId}`)}
          />
        ))}
      </CatalogGrid>
    </CatalogWrapper>
  );
};
