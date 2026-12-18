import type { IOrder } from 'models';

export type IOrderCardProps = {
  order: IOrder;
  onPay?: (order: IOrder) => void;
};
