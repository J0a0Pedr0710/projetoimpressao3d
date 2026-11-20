import { apiProject3DServer } from '@/services/api';
import { apiMock } from '@/test/common/apiMock';

import { signUpController } from '.';

describe('signUpController', () => {
  it('registers a new user and returns the response', async () => {
    const input = {
      firstName: 'João',
      lastName: 'Silva',
      email: 'joao@example.com',
      password: 'Senha@123',
      acceptTerms: true,
      repeatPassword: 'Senha@123',
    };
    const response = { message: 'User created' };

    apiMock({ method: 'post', data: response });

    await expect(signUpController.signUpUser(input)).resolves.toEqual(response);
    expect(apiProject3DServer.post).toHaveBeenCalledWith('/sign-up', input);
  });

  it('confirms the account with the provided code', async () => {
    const payload = { email: 'joao@example.com', code: '123456' };
    const response = { message: 'Account confirmed' };

    apiMock({ method: 'post', data: response });

    await expect(signUpController.confirmAccount(payload)).resolves.toEqual(response);
    expect(apiProject3DServer.post).toHaveBeenCalledWith('/confirm-auth-code', payload);
  });

  it('resends the confirmation code to the provided email', async () => {
    apiMock({ method: 'patch', data: { message: 'Code resent' } });

    await signUpController.resendConfirmationCode('joao@example.com');

    expect(apiProject3DServer.patch).toHaveBeenCalledWith('/sign-up/resend-confirmation-code', {
      email: 'joao@example.com',
    });
  });
});
