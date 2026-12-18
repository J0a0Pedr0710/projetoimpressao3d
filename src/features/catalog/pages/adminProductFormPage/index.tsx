import { Navigate, useParams } from 'react-router-dom';

import { messages } from '@/assets/messages';
import { useProductForm } from '@/features/catalog/hooks/useProductForm';
import { CatalogWrapper } from '@/features/catalog/pages/catalogPage/style';
import { FileInput } from '@/features/profile/atoms/fileInput';
import { Button } from '@/features/shared/atoms/button';
import { Title } from '@/features/shared/atoms/title';
import { ControlInput } from '@/features/shared/molecules/controlInput';
import { usePermission } from '@/hooks/usePermission';
import { EPermissions } from '@/types/enum';

export const AdminProductFormPage = () => {
  const { productId } = useParams();
  const { hasPermission } = usePermission();
  const { control, errors, onSubmit, updateImage } = useProductForm(productId);
  const { product, newProduct } = messages.titles;
  const { name, description, price, active } = messages.labels;
  const { save } = messages.texts;

  if (!hasPermission(EPermissions.ADMIN)) {
    return <Navigate to="/profile" replace />;
  }

  return (
    <CatalogWrapper>
      <Title isBold size="xl">
        {productId ? product : newProduct}
      </Title>
      <form onSubmit={onSubmit}>
        <ControlInput
          name="name"
          control={control}
          label={name}
          isRequired
          isFullWidth
          errorMessage={errors.name?.message}
        />
        <ControlInput
          name="description"
          control={control}
          label={description}
          isRequired
          isFullWidth
          errorMessage={errors.description?.message}
        />
        <ControlInput
          name="price"
          control={control}
          label={price}
          isRequired
          isFullWidth
          errorMessage={errors.price?.message}
        />
        {(['weight', 'width', 'height', 'length'] as const).map((field) => (
          <ControlInput
            key={field}
            name={field}
            control={control}
            label={messages.labels[field]}
            inputMode="decimal"
            isFullWidth
            errorMessage={errors[field]?.message}
          />
        ))}
        {productId && (
          <ControlInput name="active" control={control} label={active} type="checkbox" />
        )}
        <Button type="submit">{save}</Button>
      </form>
      {productId && (
        <FileInput
          type="file"
          accept=".jpg,.jpeg,.png,image/jpeg,image/png"
          onChange={updateImage}
        />
      )}
    </CatalogWrapper>
  );
};
