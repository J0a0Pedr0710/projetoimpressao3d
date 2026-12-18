import { EmailVerifiedForm } from '@/features/signUp/organisms/emailVerifiedForm';
import { LoginTemplate } from '@/features/shared/templates/loginTemplate';

export const EmailVerifiedPage = () => {
  return (
    <LoginTemplate>
      <EmailVerifiedForm />
    </LoginTemplate>
  );
};
