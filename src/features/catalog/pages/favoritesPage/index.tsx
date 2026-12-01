import { useMemo } from 'react';

import { useNavigate } from 'react-router-dom';

import { messages } from '@/assets/messages';
import { useFavoriteProduct } from '@/features/catalog/hooks/useFavoriteProduct';
import { useProducts } from '@/features/catalog/hooks/useProducts';
import { ProductCard } from '@/features/catalog/molecules/productCard';
import { CatalogGrid, CatalogWrapper } from '@/features/catalog/pages/catalogPage/style';
import { Title } from '@/features/shared/atoms/title';

export const FavoritesPage = () => {
  const navigate = useNavigate();
  const { products } = useProducts();
  const { favorites } = useFavoriteProduct();
  const { favorites: favoritesTitle } = messages.titles;

  const favoriteProducts = useMemo(
    () => products.filter((product) => favorites.includes(product.id)),
    [products, favorites],
  );

  return (
    <CatalogWrapper>
      <Title isBold size="xl">
        {favoritesTitle}
      </Title>
      <CatalogGrid>
        {favoriteProducts.map((product) => (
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
