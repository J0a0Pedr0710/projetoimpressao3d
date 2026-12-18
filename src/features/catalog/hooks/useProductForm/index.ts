import { useEffect } from 'react';

import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { messages } from '@/assets/messages';
import { useApp } from '@/contexts';
import { productsController } from '@/controllers/productsController';
import { type IProductFormData, parseShippingMeasure, productFormSchema } from '@/schemas/product';

export const useProductForm = (productId?: string) => {
  const navigate = useNavigate();
  const { openAlert, setLoading } = useApp();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<IProductFormData>({
    ...productFormSchema,
    defaultValues: {
      name: '',
      description: '',
      price: '',
      active: true,
      weight: '',
      width: '',
      height: '',
      length: '',
    },
  });

  useEffect(() => {
    if (!productId) return;

    let isCurrent = true;
    setLoading(true);
    productsController
      .getProduct(productId)
      .then(({ product }) => {
        if (!isCurrent) return;
        reset({
          name: product.name,
          description: product.description,
          price: String(product.price),
          active: product.active,
          weight: product.weight == null ? '' : String(product.weight),
          width: product.width == null ? '' : String(product.width),
          height: product.height == null ? '' : String(product.height),
          length: product.length == null ? '' : String(product.length),
        });
      })
      .catch((error) => {
        if (!isCurrent) return;
        openAlert(typeof error === 'string' ? error : messages.errors.unknownError, 'error');
      })
      .finally(() => {
        if (isCurrent) setLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [productId, reset, openAlert, setLoading]);

  const onSubmit = handleSubmit((data) => {
    const price = Number(data.price.replace(',', '.'));
    if (!Number.isFinite(price) || price <= 0) {
      openAlert(messages.errors.invalidValue, 'error');
      return;
    }

    const shippingData = {
      weight: parseShippingMeasure(data.weight),
      width: parseShippingMeasure(data.width),
      height: parseShippingMeasure(data.height),
      length: parseShippingMeasure(data.length),
    };
    if (Object.values(shippingData).some((value) => Number.isNaN(value))) {
      openAlert(messages.errors.invalidValue, 'error');
      return;
    }

    setLoading(true);

    const request = productId
      ? productsController.updateProduct(productId, {
          name: data.name,
          description: data.description,
          price,
          active: data.active,
          ...shippingData,
        })
      : productsController.createProduct({
          name: data.name,
          description: data.description,
          price,
          ...shippingData,
        });

    request
      .then(({ product }) => {
        openAlert(messages.success.successEdit, 'success');
        navigate(`/profile/products/${product.id}`);
      })
      .catch((error) => {
        openAlert(typeof error === 'string' ? error : messages.errors.unknownError, 'error');
      })
      .finally(() => setLoading(false));
  });

  const updateImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!productId) return;
    if (!file) {
      openAlert(messages.texts.noSelectFile, 'error');
      return;
    }
    if (!file.type.includes('image')) {
      openAlert(messages.errors.invalidFileType(false), 'error');
      return;
    }

    setLoading(true);
    productsController
      .updateProductImage(productId, file)
      .then(() => {
        openAlert(messages.success.successEdit, 'success');
      })
      .catch((error) => {
        openAlert(typeof error === 'string' ? error : messages.errors.unknownError, 'error');
      })
      .finally(() => setLoading(false));
  };

  return { control, errors, onSubmit, updateImage };
};
