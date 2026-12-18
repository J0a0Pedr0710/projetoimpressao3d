import { useSignUp } from '@/features/signUp/hooks/useSignUp';
import { EmailVerifiedActions } from '@/features/signUp/molecules/emailVerifiedActions';
import { EmailVerifiedMessage } from '@/features/signUp/molecules/emailVerifiedMessage';

import { VerifiedSuccessContainer } from './style';

export const EmailVerifiedForm = () => {
  const { handleAccessProject, handleEditProfile } = useSignUp();

  return (
    <VerifiedSuccessContainer>
      <EmailVerifiedMessage />
      <EmailVerifiedActions onAccessClick={handleAccessProject} onEditClick={handleEditProfile} />
    </VerifiedSuccessContainer>
  );
};
