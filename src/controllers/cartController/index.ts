import { apiProject3DServer } from '@/services/api';
import type { IAddProductToCart, ICreateOrder, IUpdateCartItem } from '@/types/props';
import type {
  ICartResponse,
  ICreateOrderResponse,
  IProfileResponse,
  IShippingQuoteResponse,
} from '@/types/response';
import { toApiError } from '@/utils/services/apiError';
import { errorMessage } from '@/utils/services/errorMessage';

const routeCart = '/cart';
const routeOrders = '/orders';

const getCart = () =>
  new Promise<ICartResponse>((resolve, reject) =>
    apiProject3DServer
      .get(routeCart)
      .then(({ data }) => resolve(data))
      .catch((error) => reject(errorMessage(error))),
  );

const addCart = (item: IAddProductToCart) =>
  new Promise<{ profile: IProfileResponse }>((resolve, reject) =>
    apiProject3DServer
      .post(routeCart, item)
      .then(({ data }) => resolve(data))
      .catch((error) => reject(errorMessage(error))),
  );

const updateCartItem = ({ productId, quantity }: IUpdateCartItem) =>
  new Promise<ICartResponse>((resolve, reject) =>
    apiProject3DServer
      .patch(`${routeCart}/items/${productId}`, { quantity })
      .then(({ data }) => resolve(data))
      .catch((error) => reject(errorMessage(error))),
  );

const removeCartItem = (productId: string) =>
  new Promise<ICartResponse>((resolve, reject) =>
    apiProject3DServer
      .delete(`${routeCart}/items/${productId}`)
      .then(({ data }) => resolve(data))
      .catch((error) => reject(errorMessage(error))),
  );

const quoteShipping = (cep: string) =>
  new Promise<IShippingQuoteResponse>((resolve, reject) =>
    apiProject3DServer
      .post('/shipping/quote', { cep })
      .then(({ data }) => resolve(data))
      .catch((error) => reject(toApiError(error))),
  );

const createOrder = (payload: ICreateOrder) =>
  new Promise<ICreateOrderResponse>((resolve, reject) =>
    apiProject3DServer
      .post(routeOrders, payload)
      .then(({ data }) => resolve(data))
      .catch((error) => reject(toApiError(error))),
  );

export const cartController = {
  getCart,
  addCart,
  updateCartItem,
  removeCartItem,
  quoteShipping,
  createOrder,
};
