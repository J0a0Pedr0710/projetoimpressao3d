import type { AxiosInstance } from 'axios';
import type { IRequest } from 'tests';

import { apiProject3DServer } from '@/services/api';

export const apiMock = ({ method, data, error, instance = 'apiProject3DServer' }: IRequest) => {
  const response = {
    data,
    status: error ? 500 : 200,
  };

  const instances = {
    apiProject3DServer,
  };

  const currentApi: AxiosInstance = instances[instance];

  if (error) {
    vi.spyOn(currentApi, method).mockRejectedValue({ ...response, response });
    return;
  }
  vi.spyOn(currentApi, method).mockResolvedValue(response);
};
