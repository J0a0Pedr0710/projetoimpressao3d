import { ConfirmRegistrationForm } from '@/features/signUp/organisms/confirmRegistrationForm';
import { LoginTemplate } from '@/features/shared/templates/loginTemplate';

import { ConfirmEmailContainer } from './style';

export const ConfirmRegistrationPage = () => {
  return (
    <LoginTemplate>
      <ConfirmEmailContainer>
        <ConfirmRegistrationForm />
      </ConfirmEmailContainer>
    </LoginTemplate>
  );
};
