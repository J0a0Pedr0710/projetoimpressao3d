import { apiProject3DServer } from '@/services/api';
import { apiMock } from '@/test/common/apiMock';

import { authController } from '.';

describe('authController', () => {
  it('sends credentials to the sign-in endpoint and returns the token response', async () => {
    const input = { email: 'user@example.com', password: 'Senha@123' };
    const response = {
      token: 'jwt-token',
      user: { userId: '1', firstName: 'João', lastName: 'Silva' },
    };

    apiMock({ method: 'post', data: response });

    await expect(authController.signIn(input)).resolves.toEqual(response);
    expect(apiProject3DServer.post).toHaveBeenCalledWith('/sign-in', input);
  });

  it('sends a request to verify the current token', async () => {
    apiMock({ method: 'post', data: { valid: true } });

    await expect(authController.verifyToken()).resolves.toBeDefined();
    expect(apiProject3DServer.post).toHaveBeenCalledWith('/verify-token');
  });

  it('rejects with the error message when sign-in fails', async () => {
    apiMock({ method: 'post', error: true, data: { description: 'Invalid credentials' } });

    await expect(authController.signIn({ email: 'x@x.com', password: 'wrong' })).rejects.toBe(
      'Invalid credentials',
    );
  });
});
