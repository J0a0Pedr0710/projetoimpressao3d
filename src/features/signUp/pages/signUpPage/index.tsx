import { SignUpForm } from '@/features/signUp/organisms/signUpForm';
import { LoginTemplate } from '@/features/shared/templates/loginTemplate';

export const SignUpPage = () => {
  return (
    <LoginTemplate>
      <SignUpForm />
    </LoginTemplate>
  );
};
