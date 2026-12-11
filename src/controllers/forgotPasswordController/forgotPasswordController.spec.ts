import { apiProject3DServer } from '@/services/api';
import { apiMock } from '@/test/common/apiMock';

import { forgotPasswordController } from '.';

describe('forgotPasswordController', () => {
  it('sends the email to request a new password reset code', async () => {
    const input = { email: 'user@example.com' };
    const response = { message: 'Code sent' };

    apiMock({ method: 'post', data: response });

    await expect(forgotPasswordController.requestNewCode(input)).resolves.toEqual(response);
    expect(apiProject3DServer.post).toHaveBeenCalledWith('/forget-password', input);
  });

  it('sends the new password and code to update the password', async () => {
    const input = { email: 'user@example.com', confirmCode: '123456', newPassword: 'Nova@123' };
    const response = { message: 'Password updated' };

    apiMock({ method: 'post', data: response });

    await expect(forgotPasswordController.updatePassword(input)).resolves.toEqual(response);
    expect(apiProject3DServer.post).toHaveBeenCalledWith('/verify-forget-pass-code', input);
  });
});
