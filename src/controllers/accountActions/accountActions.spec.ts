import { apiProject3DServer } from '@/services/api';
import { apiMock } from '@/test/common/apiMock';

import { AccountActionsController } from '.';

describe('AccountActionsController', () => {
  it('sends a delete request to remove the authenticated user account', async () => {
    apiMock({ method: 'delete', data: undefined });

    await expect(AccountActionsController.deleteAccount()).resolves.toBeUndefined();
    expect(apiProject3DServer.delete).toHaveBeenCalledWith('/delete-account');
  });

  it('rejects with the error message when the request fails', async () => {
    apiMock({ method: 'delete', error: true, data: { description: 'Unauthorized' } });

    await expect(AccountActionsController.deleteAccount()).rejects.toBe('Unauthorized');
  });
});
