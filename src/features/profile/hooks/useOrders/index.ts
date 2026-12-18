import { useCallback, useEffect, useRef, useState } from 'react';

import type { IOrder } from 'models';

import { messages } from '@/assets/messages';
import { useApp } from '@/contexts';
import { ordersController } from '@/controllers/ordersController';

export const ORDERS_POLLING_INTERVAL_MS = 15_000;
export const ORDERS_POLLING_MAX_MS = 15 * 60_000;

const isAwaitingConfirmation = (order: IOrder) =>
  order.paymentStatus === 'in_process' ||
  (order.paymentStatus === 'pending' && Boolean(order.payment?.id));

export const useOrders = () => {
  const { openAlert, setLoading } = useApp();
  const [orders, setOrders] = useState<IOrder[]>([]);
  const pollingStartedAt = useRef<number | null>(null);

  const loadOrders = useCallback(
    (isCurrent: () => boolean = () => true, silent = false) => {
      if (!silent) setLoading(true);
      return ordersController
        .getOrders()
        .then(({ orders }) => {
          if (!isCurrent()) return;
          setOrders(orders);
        })
        .catch((error) => {
          if (!isCurrent() || silent) return;
          openAlert(typeof error === 'string' ? error : messages.errors.unknownError, 'error');
        })
        .finally(() => {
          if (isCurrent() && !silent) setLoading(false);
        });
    },
    [openAlert, setLoading],
  );

  useEffect(() => {
    let isCurrent = true;
    void loadOrders(() => isCurrent);
    return () => {
      isCurrent = false;
    };
  }, [loadOrders]);

  const hasPendingPayments = orders.some(isAwaitingConfirmation);

  useEffect(() => {
    if (!hasPendingPayments) {
      pollingStartedAt.current = null;
      return;
    }

    pollingStartedAt.current ??= Date.now();
    let isCurrent = true;
    const interval = setInterval(() => {
      if (Date.now() - (pollingStartedAt.current ?? 0) > ORDERS_POLLING_MAX_MS) {
        clearInterval(interval);
        return;
      }
      void loadOrders(() => isCurrent, true);
    }, ORDERS_POLLING_INTERVAL_MS);

    return () => {
      isCurrent = false;
      clearInterval(interval);
    };
  }, [hasPendingPayments, loadOrders]);

  const refresh = useCallback(() => loadOrders(), [loadOrders]);

  return { orders, refresh };
};
