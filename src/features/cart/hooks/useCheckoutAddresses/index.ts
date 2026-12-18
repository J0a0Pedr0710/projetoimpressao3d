import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';

import type { IProfileAddressDataInputModel } from 'props';
import { type FieldPath, useForm } from 'react-hook-form';
import type { ILocationZipCodeResponse } from 'response';

import { messages } from '@/assets/messages';
import { useBillingAddress, useProfile } from '@/contexts';
import { locationController } from '@/controllers/location';
import {
  type IBillingAddressData,
  billingAddressFormSchema,
  billingAddressSchema,
} from '@/schemas/billingAddress';
import {
  type IProfileData,
  profileAddressDataSchema,
  profileDataSchema,
} from '@/schemas/profileData';
import { verifyCep } from '@/utils/verify/verifyCep';

const COUNTRY = 'BR';
const onlyDigits = (value: string) => value.replace(/\D/g, '');

type IUseCheckoutAddresses = {
  requiredCep: string | null;
  onDeliveryAddressSaved: (address: IProfileAddressDataInputModel['address']) => void;
  onBillingAddressSaved: () => void;
};

export const useCheckoutAddresses = ({
  requiredCep,
  onDeliveryAddressSaved,
  onBillingAddressSaved,
}: IUseCheckoutAddresses) => {
  const { profile, addAddress } = useProfile();
  const { addBillingAddress } = useBillingAddress();
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [isBillingModalOpen, setIsBillingModalOpen] = useState(false);
  const [disableFields, setDisableFields] = useState<(keyof ILocationZipCodeResponse)[]>([]);
  const [billingDisableFields, setBillingDisableFields] = useState<
    (keyof ILocationZipCodeResponse)[]
  >([]);
  const [isCepValid, setIsCepValid] = useState(false);
  const [isBillingCepValid, setIsBillingCepValid] = useState(false);

  const {
    control: addressControl,
    getValues,
    setValue,
    watch,
    formState: { errors: addressErrors },
    setError,
    clearErrors,
  } = useForm<IProfileData>(profileDataSchema);
  const {
    control: billingControl,
    getValues: getBillingValues,
    setValue: setBillingValue,
    watch: watchBilling,
    formState: { errors: billingErrors },
    setError: setBillingError,
    clearErrors: clearBillingErrors,
  } = useForm<IBillingAddressData>(billingAddressFormSchema);

  const cep = watch('address.cep');
  const billingCep = watchBilling('billingAddress.cep');

  useEffect(() => {
    setValue('address.country', COUNTRY);
    if (profile.telephone) setValue('telephone', profile.telephone);
  }, [profile.telephone, setValue]);

  useEffect(() => {
    setBillingValue('billingAddress.country', COUNTRY);
  }, [setBillingValue]);

  useEffect(() => {
    const fields = ['city', 'state', 'street', 'neighborhood'] as const;
    const currentCep = cep ?? '';
    if (!verifyCep({ cep: currentCep, shortCountry: COUNTRY })) {
      setIsCepValid(false);
      setDisableFields([]);
      return;
    }

    setIsCepValid(false);
    setDisableFields([]);
    clearErrors('address.cep');
    let isCurrentRequest = true;

    locationController
      .getLocation(currentCep, COUNTRY)
      .then((response) => {
        if (!isCurrentRequest) return;
        setIsCepValid(true);
        const newDisabledFields: (keyof ILocationZipCodeResponse)[] = [];
        fields.forEach((field) => {
          const value = response[field];
          if (value) {
            setValue(`address.${field}`, value);
            newDisabledFields.push(field);
          }
        });
        setDisableFields(newDisabledFields);
      })
      .catch(() => {
        if (!isCurrentRequest) return;
        setIsCepValid(false);
        setDisableFields([...fields]);
        setError('address.cep', { type: 'manual', message: messages.errors.zipCodeError });
      });

    return () => {
      isCurrentRequest = false;
    };
  }, [cep, clearErrors, setError, setValue]);

  useEffect(() => {
    const fields = ['city', 'state', 'street', 'neighborhood', 'stateAbbreviation'] as const;
    const currentCep = billingCep ?? '';
    if (!verifyCep({ cep: currentCep, shortCountry: COUNTRY })) {
      setIsBillingCepValid(false);
      setBillingDisableFields([]);
      return;
    }

    setIsBillingCepValid(false);
    setBillingDisableFields([]);
    clearBillingErrors('billingAddress.cep');
    let isCurrentRequest = true;

    locationController
      .getLocation(currentCep, COUNTRY)
      .then((response) => {
        if (!isCurrentRequest) return;
        setIsBillingCepValid(true);
        const newDisabledFields: (keyof ILocationZipCodeResponse)[] = [];
        fields.forEach((field) => {
          const value = response[field];
          if (value) {
            setBillingValue(`billingAddress.${field}` as FieldPath<IBillingAddressData>, value);
            newDisabledFields.push(field);
          }
        });
        setBillingDisableFields(newDisabledFields);
      })
      .catch(() => {
        if (!isCurrentRequest) return;
        setIsBillingCepValid(false);
        setBillingDisableFields([...fields]);
        setBillingError('billingAddress.cep', {
          type: 'manual',
          message: messages.errors.zipCodeError,
        });
      });

    return () => {
      isCurrentRequest = false;
    };
  }, [billingCep, clearBillingErrors, setBillingError, setBillingValue]);

  const openAddressModal = () => {
    if (requiredCep) setValue('address.cep', requiredCep);
    setIsAddressModalOpen(true);
  };

  const onSubmitAddress = (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    clearErrors();

    const data = getValues();
    const addressCep = onlyDigits(data.address?.cep ?? '');
    if (!verifyCep({ cep: addressCep, shortCountry: COUNTRY }) || !isCepValid) {
      setError('address.cep', { type: 'manual', message: messages.errors.zipCodeError });
      return;
    }

    if (requiredCep && addressCep !== requiredCep) {
      setError('address.cep', { type: 'manual', message: messages.errors.shippingCepMismatch });
      return;
    }

    const validation = profileAddressDataSchema.safeParse({
      telephone: data.telephone,
      address: { ...data.address, country: COUNTRY },
    });

    if (!validation.success) {
      validation.error.issues.forEach((issue) => {
        setError(issue.path.join('.') as FieldPath<IProfileData>, {
          type: 'manual',
          message: issue.message,
        });
      });
      return;
    }

    const { address, telephone } = validation.data;
    const formatted: IProfileAddressDataInputModel = {
      telephone,
      address: {
        cep: onlyDigits(address.cep),
        country: COUNTRY,
        city: address.city ?? '',
        state: address.state ?? '',
        street: address.street,
        number: address.number,
        complement: address.complement ?? '',
        neighborhood: address.neighborhood,
      },
    };

    void addAddress(formatted).then((added) => {
      if (!added) return;
      setIsAddressModalOpen(false);
      onDeliveryAddressSaved(formatted.address);
    });
  };

  const onSubmitBillingAddress = (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    clearBillingErrors();

    const data = getBillingValues();
    const addressCep = data.billingAddress?.cep ?? '';
    if (!verifyCep({ cep: addressCep, shortCountry: COUNTRY }) || !isBillingCepValid) {
      setBillingError('billingAddress.cep', {
        type: 'manual',
        message: messages.errors.zipCodeError,
      });
      return;
    }

    const validation = billingAddressSchema.safeParse({
      billingAddress: { ...data.billingAddress, country: COUNTRY, cep: addressCep },
    });
    if (!validation.success) {
      validation.error.issues.forEach((issue) => {
        setBillingError(issue.path.join('.') as FieldPath<IBillingAddressData>, {
          type: 'manual',
          message: issue.message,
        });
      });
      return;
    }

    void addBillingAddress({
      billingAddress: {
        name: data.billingAddress.name,
        telephone: data.billingAddress.telephone,
        cep: onlyDigits(addressCep),
        country: COUNTRY,
        city: data.billingAddress.city,
        state: data.billingAddress.state,
        street: data.billingAddress.street,
        number: data.billingAddress.number,
        complement: data.billingAddress.complement ?? '',
        neighborhood: data.billingAddress.neighborhood,
      },
    }).then((added) => {
      if (!added) return;
      setIsBillingModalOpen(false);
      onBillingAddressSaved();
    });
  };

  return {
    addressControl,
    addressErrors,
    disableFields,
    isAddressModalOpen,
    openAddressModal,
    closeAddressModal: () => setIsAddressModalOpen(false),
    onSubmitAddress,
    billingControl,
    billingErrors,
    billingDisableFields,
    isBillingModalOpen,
    openBillingModal: () => setIsBillingModalOpen(true),
    closeBillingModal: () => setIsBillingModalOpen(false),
    onSubmitBillingAddress,
  };
};
