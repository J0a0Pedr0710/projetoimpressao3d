import { loadMercadoPago } from '@mercadopago/sdk-js';

import { env } from '@/constants/env';

export type IMercadoPagoField = {
  mount: (containerId: string) => IMercadoPagoField;
  unmount: () => void;
  on: (event: string, callback: (data: Record<string, unknown>) => void) => void;
};

export type IMercadoPagoCardToken = {
  id: string;
  first_six_digits?: string;
  last_four_digits?: string;
};

export type IMercadoPagoInstance = {
  fields: {
    create: (
      type: 'cardNumber' | 'expirationDate' | 'securityCode',
      options?: { placeholder?: string; style?: Record<string, string> },
    ) => IMercadoPagoField;
    createCardToken: (data: {
      cardholderName: string;
      identificationType: string;
      identificationNumber: string;
    }) => Promise<IMercadoPagoCardToken | void>;
  };
};

type IMercadoPagoConstructor = new (
  publicKey: string,
  options?: { locale?: string },
) => IMercadoPagoInstance;

let instancePromise: Promise<IMercadoPagoInstance> | null = null;

export const getMercadoPago = () => {
  instancePromise ??= loadMercadoPago().then(() => {
    const MercadoPago = (window as unknown as { MercadoPago?: IMercadoPagoConstructor })
      .MercadoPago;
    if (!MercadoPago || !env.MP_PUBLIC_KEY) {
      instancePromise = null;
      throw new Error('MercadoPago.js indisponível');
    }
    return new MercadoPago(env.MP_PUBLIC_KEY, { locale: 'pt-BR' });
  });
  return instancePromise;
};
