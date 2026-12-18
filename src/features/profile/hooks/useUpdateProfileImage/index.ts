import { useCallback } from 'react';

import { messages } from '@/assets/messages';
import { useApp, useProfile } from '@/contexts';
import { profileController } from '@/controllers/profileController';

export const useUpdateProfileImage = () => {
  const { imgProfile, setProfileImg } = useProfile();
  const { openAlert, setLoading } = useApp();

  const { unknownError, invalidFileType } = messages.errors;
  const { noSelectFile } = messages.texts;

  const updateProfileImage = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) {
        openAlert(noSelectFile, 'error');
        return;
      }

      if (!file.type.includes('image')) {
        openAlert(invalidFileType(false), 'error');
        return;
      }

      const localImageUrl = URL.createObjectURL(file);
      setProfileImg(localImageUrl);

      setLoading(true);
      profileController
        .updateProfileImage(file)
        .then(() => {
          openAlert(messages.success.successEdit, 'success');
        })
        .catch((errorMessage) => {
          setProfileImg(imgProfile);
          openAlert(errorMessage ? errorMessage : unknownError, 'error');
        })
        .finally(() => {
          setLoading(false);
        });
    },
    [imgProfile, setProfileImg, openAlert, setLoading, noSelectFile, invalidFileType, unknownError],
  );

  return { updateProfileImage };
};
