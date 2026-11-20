import type { FormEventHandler } from 'react';
import type { Control, FieldErrors } from 'react-hook-form';
import type { ILocationZipCodeResponse } from 'response';

import type { IBillingAddressData } from '@/schemas/billingAddress';

export type IBuyBillingModal = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  control: Control<IBillingAddressData>;
  errors: FieldErrors<IBillingAddressData>;
  disableFields: (keyof ILocationZipCodeResponse)[];
};
