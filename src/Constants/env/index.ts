import { envSchema } from '@/schemas/env';

const getEnv = () => {
  const envVariables = {
    APP_ENV: import.meta.env.VITE_APP_NODE_ENV,
    API_PROJECT3DSERVER: import.meta.env.VITE_PS_API_URL,
    WHATSAPP_NUMBER: import.meta.env.VITE_WHATSAPP_NUMBER,
    MP_PUBLIC_KEY: import.meta.env.VITE_MERCADO_PAGO_PUBLIC_KEY,
  };

  if (import.meta.env.NODE_ENV === 'test') {
    return envVariables;
  }

  const _env = envSchema.safeParse(envVariables);

  if (!_env.success) {
    const errors = _env.error.issues
      .map((err) => `${err.path.join('.')}: ${err.message}`)
      .join(', ');
    throw new Error(`Invalid environment variables: ${errors}`);
  }

  return _env.data;
};

export const env = getEnv();
