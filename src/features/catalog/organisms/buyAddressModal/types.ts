import type { FormEventHandler } from 'react';
import type { Control, FieldErrors } from 'react-hook-form';
import type { ILocationZipCodeResponse } from 'response';

import type { IProfileData } from '@/schemas/profileData';

export type IBuyAddressModal = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  control: Control<IProfileData>;
  errors: FieldErrors<IProfileData>;
  disableFields: (keyof ILocationZipCodeResponse)[];
};
