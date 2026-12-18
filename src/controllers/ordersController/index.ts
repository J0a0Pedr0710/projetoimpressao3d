import { apiProject3DServer } from '@/services/api';
import type { IMercadoPagoPayment } from '@/types/props';
import type {
  IInstallmentsResponse,
  IOrderResponse,
  IOrdersResponse,
  IPaymentResponse,
} from '@/types/response';
import { toApiError } from '@/utils/services/apiError';
import { errorMessage } from '@/utils/services/errorMessage';

const route = '/orders';

const getOrders = () =>
  new Promise<IOrdersResponse>((resolve, reject) =>
    apiProject3DServer
      .get(`${route}/list`)
      .then(({ data }) => resolve(data))
      .catch((error) => reject(errorMessage(error))),
  );

const getOrder = (orderId: string) =>
  new Promise<IOrderResponse>((resolve, reject) =>
    apiProject3DServer
      .get(`${route}/${orderId}`)
      .then(({ data }) => resolve(data))
      .catch((error) => reject(errorMessage(error))),
  );

const getInstallments = (orderId: string, bin: string) =>
  new Promise<IInstallmentsResponse>((resolve, reject) =>
    apiProject3DServer
      .get(`${route}/${orderId}/installments`, { params: { bin } })
      .then(({ data }) => resolve(data))
      .catch((error) => reject(errorMessage(error))),
  );

const processPayment = (orderId: string, payment: IMercadoPagoPayment) =>
  new Promise<IPaymentResponse>((resolve, reject) =>
    apiProject3DServer
      .post(`${route}/${orderId}/payment`, payment)
      .then(({ data }) => resolve(data))
      .catch((error) => reject(toApiError(error))),
  );

export const ordersController = { getOrders, getOrder, getInstallments, processPayment };
