import { useState } from 'react';

import { Navigate } from 'react-router-dom';

import { messages } from '@/assets/messages';
import { useAdminProducts } from '@/features/catalog/hooks/useAdminProducts';
import { CatalogWrapper } from '@/features/catalog/pages/catalogPage/style';
import { ConfirmDeleteModal } from '@/features/profile/molecules/confirmDeleteModal';
import { Button } from '@/features/shared/atoms/button';
import { Text } from '@/features/shared/atoms/text';
import { Title } from '@/features/shared/atoms/title';
import { usePermission } from '@/hooks/usePermission';
import { EPermissions } from '@/types/enum';
import { formatNumberToPrice } from '@/utils/format/formatPrice';
import { useNavigations } from '@/utils/services/getNavigation';

export const AdminProductsPage = () => {
  const { hasPermission } = usePermission();
  const { products, removeProduct } = useAdminProducts();
  const { handleCreateProductNavigation, handleEditProductNavigation } = useNavigations();
  const [productToDelete, setProductToDelete] = useState<string | null>(null);
  const { catalogAdmin } = messages.titles;
  const { addProduct, edit, exclude, active, inactive } = messages.texts;

  if (!hasPermission(EPermissions.ADMIN)) {
    return <Navigate to="/catalog" replace />;
  }

  return (
    <CatalogWrapper>
      <Title isBold size="xl">
        {catalogAdmin}
      </Title>
      <Button type="button" onClick={handleCreateProductNavigation}>
        {addProduct}
      </Button>
      {products.map((product) => (
        <div key={product.id}>
          <Text isBold>{product.name}</Text>
          <Text>{formatNumberToPrice(product.price)}</Text>
          <Text>{product.active ? active : inactive}</Text>
          <Button
            type="button"
            variant="secondary"
            onClick={() => handleEditProductNavigation(product.id)}
          >
            {edit}
          </Button>
          <Button type="button" variant="secondary" onClick={() => setProductToDelete(product.id)}>
            {exclude}
          </Button>
        </div>
      ))}
      <ConfirmDeleteModal
        isOpen={productToDelete !== null}
        onClose={() => setProductToDelete(null)}
        onConfirm={() => {
          if (!productToDelete) return;
          void removeProduct(productToDelete).finally(() => setProductToDelete(null));
        }}
        title={messages.texts.confirmDeleteProduct}
        message={messages.texts.confirmDeleteProductMessage}
      />
    </CatalogWrapper>
  );
};
