import type { IApiError } from 'response';

import { errorMessage } from '@/utils/services/errorMessage';

type IErrorBody = {
  message?: unknown;
  code?: unknown;
  currentTotal?: unknown;
  productNames?: unknown;
};

export const toApiError = (error: unknown): IApiError => {
  const response =
    typeof error === 'object' && error !== null && 'response' in error
      ? (error as { response?: { status?: number; data?: IErrorBody } }).response
      : undefined;
  const body = response?.data ?? {};
  const message = errorMessage(error) as unknown;

  return {
    message: typeof message === 'string' ? message : null,
    code: typeof body.code === 'string' ? body.code : null,
    status: typeof response?.status === 'number' ? response.status : null,
    ...(typeof body.currentTotal === 'number' ? { currentTotal: body.currentTotal } : {}),
    ...(Array.isArray(body.productNames)
      ? { productNames: body.productNames.filter((n): n is string => typeof n === 'string') }
      : {}),
  };
};
