import { messages } from '@/assets/messages';
import { ConfirmButton } from '@/features/signUp/molecules/confirmCodeButton/style';
import type { IConfirmCodeButton } from '@/features/signUp/molecules/confirmCodeButton/types';
import { Button } from '@/features/shared/atoms/button';

export const ConfirmCodeButton = ({ isLoading }: IConfirmCodeButton) => {
  const { confirmAccount } = messages.texts;

  return (
    <ConfirmButton>
      <Button type="submit" isFullWidth isLoading={isLoading} disabled={isLoading}>
        {confirmAccount}
      </Button>
    </ConfirmButton>
  );
};
