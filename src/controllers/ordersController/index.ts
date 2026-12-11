import { apiProject3DServer } from '@/services/api';
import type { IOrdersResponse, IPaymentResponse } from '@/types/response';
import type { IMercadoPagoPayment } from 'props';
import { errorMessage } from '@/utils/services/errorMessage';

const route = '/orders';

const getOrders = () =>
  new Promise<IOrdersResponse>((resolve, reject) =>
    apiProject3DServer
      .get(`${route}/list`)
      .then(({ data }) => resolve(data))
      .catch((error) => reject(errorMessage(error))),
  );

const processPayment = (orderId: string, payment: IMercadoPagoPayment) =>
  new Promise<IPaymentResponse>((resolve, reject) =>
    apiProject3DServer
      .post(`${route}/${orderId}/payment`, payment)
      .then(({ data }) => resolve(data))
      .catch((error) => reject(errorMessage(error))),
  );

export const ordersController = { getOrders, processPayment };
