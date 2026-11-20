import { apiProject3DServer } from '@/services/api';
import type { IBuyProduct, ICreateProduct, IUpdateProduct } from '@/types/props';
import type {
  ICreateOrderResponse,
  IProductResponse,
  IProductsResponse,
  IProfileResponse,
} from '@/types/response';
import { errorMessage } from '@/utils/services/errorMessage';

const route = '/products';

const getProducts = () =>
  new Promise<IProductsResponse>((resolve, reject) =>
    apiProject3DServer
      .get(route)
      .then(({ data }) => resolve(data))
      .catch((error) => reject(errorMessage(error))),
  );

const getAdminProducts = () =>
  new Promise<IProductsResponse>((resolve, reject) =>
    apiProject3DServer
      .get(`${route}/admin`)
      .then(({ data }) => resolve(data))
      .catch((error) => reject(errorMessage(error))),
  );

const getProduct = (productId: string) =>
  new Promise<IProductResponse>((resolve, reject) =>
    apiProject3DServer
      .get(`${route}/${productId}`)
      .then(({ data }) => resolve(data))
      .catch((error) => reject(errorMessage(error))),
  );

const createProduct = (data: ICreateProduct) =>
  new Promise<IProductResponse>((resolve, reject) =>
    apiProject3DServer
      .post(route, data)
      .then(({ data }) => resolve(data))
      .catch((error) => reject(errorMessage(error))),
  );

const updateProduct = (productId: string, data: IUpdateProduct) =>
  new Promise<IProductResponse>((resolve, reject) =>
    apiProject3DServer
      .patch(`${route}/${productId}`, data)
      .then(({ data }) => resolve(data))
      .catch((error) => reject(errorMessage(error))),
  );

const updateProductImage = (productId: string, file: File) =>
  new Promise<void>((resolve, reject) => {
    const formData = new FormData();
    formData.append('file', file);
    apiProject3DServer
      .patch(`${route}/${productId}/image`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      .then(() => resolve())
      .catch((error) => reject(errorMessage(error)));
  });

const deleteProduct = (productId: string) =>
  new Promise<void>((resolve, reject) =>
    apiProject3DServer
      .delete(`${route}/${productId}`)
      .then(() => resolve())
      .catch((error) => reject(errorMessage(error))),
  );

const favoriteProduct = (productId: string) =>
  new Promise<IProfileResponse>((resolve, reject) =>
    apiProject3DServer
      .post(`${route}/${productId}/favorite`)
      .then(({ data }) => resolve({ ...data.profile }))
      .catch((error) => reject(errorMessage(error))),
  );

const unfavoriteProduct = (productId: string) =>
  new Promise<IProfileResponse>((resolve, reject) =>
    apiProject3DServer
      .delete(`${route}/${productId}/favorite`)
      .then(({ data }) => resolve({ ...data.profile }))
      .catch((error) => reject(errorMessage(error))),
  );

const buyProduct = (productId: string, data: IBuyProduct) =>
  new Promise<ICreateOrderResponse>((resolve, reject) =>
    apiProject3DServer
      .post(`${route}/${productId}/buy`, data)
      .then(({ data }) => resolve(data))
      .catch((error) => reject(errorMessage(error))),
  );

export const productsController = {
  getProducts,
  getAdminProducts,
  getProduct,
  createProduct,
  updateProduct,
  updateProductImage,
  deleteProduct,
  favoriteProduct,
  unfavoriteProduct,
  buyProduct,
};
