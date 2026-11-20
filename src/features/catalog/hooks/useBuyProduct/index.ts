import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';

import type { IMercadoPagoPayment, IProfileAddressDataInputModel } from 'props';
import { type FieldPath, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import type { ICreateOrderResponse, ILocationZipCodeResponse } from 'response';

import { messages } from '@/assets/messages';
import { useApp, useAuth, useBillingAddress, useProfile } from '@/contexts';
import { cartController } from '@/controllers/cartController';
import { locationController } from '@/controllers/location';
import { ordersController } from '@/controllers/ordersController';
import { productsController } from '@/controllers/productsController';
import type { ICardData } from '@/features/catalog/organisms/buyPaymentModal/types';
import type { IPaymentResult } from '@/features/catalog/organisms/buyResultModal/types';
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
import { EPaymentMethod } from '@/types/enum';
import { verifyCep } from '@/utils/verify/verifyCep';

type IBuyForm = {
  quantity: string;
};

export const useBuyProduct = (productId: string, productPrice = 0) => {
  const navigate = useNavigate();
  const { token } = useAuth();
  const { profile, addAddress } = useProfile();
  const { billingAddresses, addBillingAddress } = useBillingAddress();
  const { openAlert, setLoading } = useApp();
  const { control, handleSubmit } = useForm<IBuyForm>();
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
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [isBillingModalOpen, setIsBillingModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [pendingQuantity, setPendingQuantity] = useState(1);
  const [pendingAddress, setPendingAddress] = useState<
    IProfileAddressDataInputModel['address'] | null
  >(null);
  const [pendingPaymentMethod, setPendingPaymentMethod] = useState<EPaymentMethod>(
    EPaymentMethod.CREDIT,
  );
  const [pendingCardData, setPendingCardData] = useState<ICardData | undefined>(undefined);
  const [paymentResult, setPaymentResult] = useState<IPaymentResult | null>(null);
  const [isResultModalOpen, setIsResultModalOpen] = useState(false);
  const [disableFields, setDisableFields] = useState<(keyof ILocationZipCodeResponse)[]>([]);
  const [isCepValid, setIsCepValid] = useState(false);
  const [isBillingCepValid, setIsBillingCepValid] = useState(false);
  const [billingDisableFields, setBillingDisableFields] = useState<
    (keyof ILocationZipCodeResponse)[]
  >([]);
  const country = 'BR';
  const cep = watch('address.cep');
  const billingCep = watchBilling('billingAddress.cep');

  useEffect(() => {
    setValue('address.country', country);
    if (profile.telephone) setValue('telephone', profile.telephone);
  }, [profile.telephone, setValue]);

  useEffect(() => {
    setBillingValue('billingAddress.country', country);
  }, [setBillingValue]);

  useEffect(() => {
    const fields = [
      'city',
      'state',
      'street',
      'neighborhood',
    ] as const satisfies readonly (keyof ILocationZipCodeResponse)[];
    const currentCep = cep ?? '';

    if (!verifyCep({ cep: currentCep, shortCountry: country })) {
      setIsCepValid(false);
      setDisableFields([]);
      return;
    }

    setIsCepValid(false);
    setDisableFields([]);
    clearErrors('address.cep');
    let isCurrentRequest = true;

    locationController
      .getLocation(currentCep, country)
      .then((response) => {
        if (!isCurrentRequest) return;
        setIsCepValid(true);
        clearErrors('address.cep');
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
        setError('address.cep', {
          type: 'manual',
          message: messages.error.zipCodeError,
        });
      });

    return () => {
      isCurrentRequest = false;
    };
  }, [cep, clearErrors, setError, setValue]);

  useEffect(() => {
    const fields = [
      'city',
      'state',
      'street',
      'neighborhood',
      'stateAbbreviation',
    ] as const satisfies readonly (keyof ILocationZipCodeResponse)[];
    const currentCep = billingCep ?? '';

    if (!verifyCep({ cep: currentCep, shortCountry: country })) {
      setIsBillingCepValid(false);
      setBillingDisableFields([]);
      return;
    }

    setIsBillingCepValid(false);
    setBillingDisableFields([]);
    clearBillingErrors('billingAddress.cep');
    let isCurrentRequest = true;

    locationController
      .getLocation(currentCep, country)
      .then((response) => {
        if (!isCurrentRequest) return;
        setIsBillingCepValid(true);
        clearBillingErrors('billingAddress.cep');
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
          message: messages.error.zipCodeError,
        });
      });

    return () => {
      isCurrentRequest = false;
    };
  }, [billingCep, clearBillingErrors, setBillingError, setBillingValue]);

  const requireAuth = () => {
    if (token) return true;
    navigate('/sign-in');
    return false;
  };

  const addToCart = () => {
    if (!requireAuth()) return;

    setLoading(true);
    cartController
      .addCart({ productId, quantity: 1 })
      .then(() => {
        openAlert(messages.success.productAddedToCart, 'success');
        navigate('/cart');
      })
      .catch((error) => {
        openAlert(typeof error === 'string' ? error : messages.error.unknownError, 'error');
      })
      .finally(() => setLoading(false));
  };

  const buyProduct = (
    address: IProfileAddressDataInputModel['address'],
    quantity: number,
    payment: IMercadoPagoPayment,
  ) => {
    setLoading(true);
    productsController
      .buyProduct(productId, {
        quantity,
        address: {
          cep: address.cep,
          street: address.street,
          number: address.number,
          complement: address.complement,
          neighborhood: address.neighborhood,
          city: address.city,
          state: address.state,
        },
        payment,
      })
      .then((response: ICreateOrderResponse) => {
        const orderId = response.order.id;
        const isPixOrBoleto =
          pendingPaymentMethod === EPaymentMethod.PIX ||
          pendingPaymentMethod === EPaymentMethod.BOLETO;

        if (!isPixOrBoleto) {
          openAlert(messages.success.orderCreated, 'success');
          navigate('/profile/my-orders');
          return;
        }

        return ordersController.processPayment(orderId, payment).then((p) => {
          if (
            pendingPaymentMethod === EPaymentMethod.PIX &&
            p.payment.pixQrCode &&
            p.payment.pixQrCodeBase64
          ) {
            setPaymentResult({
              paymentType: 'pix',
              paymentId: p.payment.paymentId,
              status: p.payment.status,
              pixQrCode: p.payment.pixQrCode,
              pixQrCodeBase64: p.payment.pixQrCodeBase64,
            });
            setIsResultModalOpen(true);
          } else if (
            pendingPaymentMethod === EPaymentMethod.BOLETO &&
            p.payment.boletoUrl &&
            p.payment.boletoBarCode
          ) {
            setPaymentResult({
              paymentType: 'boleto',
              paymentId: p.payment.paymentId,
              status: p.payment.status,
              boletoUrl: p.payment.boletoUrl,
              boletoBarCode: p.payment.boletoBarCode,
            });
            setIsResultModalOpen(true);
          } else {
            openAlert(messages.success.orderCreated, 'success');
            navigate('/profile/my-orders');
          }
        });
      })
      .catch((error) => {
        openAlert(typeof error === 'string' ? error : messages.error.unknownError, 'error');
      })
      .finally(() => setLoading(false));
  };

  const onBuy = handleSubmit((data) => {
    if (!requireAuth()) return;

    const address = profile.address;
    const quantity = Number(data.quantity);
    if (!Number.isInteger(quantity) || quantity < 1) {
      openAlert(messages.error.invalidValue, 'error');
      return;
    }

    if (!address?.cep || !address.street || !address.number) {
      setPendingQuantity(quantity);
      setIsAddressModalOpen(true);
      return;
    }

    setPendingQuantity(quantity);
    setPendingAddress({
      cep: address.cep,
      street: address.street,
      number: address.number,
      complement: address.complement ?? '',
      neighborhood: address.neighborhood,
      city: address.city,
      state: address.state,
      country: country,
    });
    if (billingAddresses.length > 0) {
      setIsPaymentModalOpen(true);
    } else {
      setIsBillingModalOpen(true);
    }
  });

  const onSubmitAddressAndBuy = (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    clearErrors();

    const data = getValues();
    const addressCep = data.address?.cep ?? '';
    if (
      !verifyCep({ cep: addressCep, shortCountry: country }) ||
      (country === 'BR' && !isCepValid)
    ) {
      setError('address.cep', {
        type: 'manual',
        message: messages.error.zipCodeError,
      });
      return;
    }

    const validation = profileAddressDataSchema.safeParse({
      telephone: data.telephone,
      address: {
        ...data.address,
        country,
      },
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
    const formattedAddress: IProfileAddressDataInputModel = {
      telephone,
      address: {
        cep: address.cep.replace(/\D/g, ''),
        country,
        city: address.city ?? '',
        state: address.state ?? '',
        street: address.street,
        number: address.number,
        complement: address.complement ?? '',
        neighborhood: address.neighborhood,
      },
    };

    void addAddress(formattedAddress).then((added) => {
      if (!added) return;
      setIsAddressModalOpen(false);
      setPendingAddress(formattedAddress.address);
      if (billingAddresses.length > 0) {
        setIsPaymentModalOpen(true);
      } else {
        setIsBillingModalOpen(true);
      }
    });
  };

  const onSubmitBillingAddress = (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    clearBillingErrors();

    const data = getBillingValues();
    const addressCep = data.billingAddress?.cep ?? '';
    if (!verifyCep({ cep: addressCep, shortCountry: country }) || !isBillingCepValid) {
      setBillingError('billingAddress.cep', {
        type: 'manual',
        message: messages.error.zipCodeError,
      });
      return;
    }

    const validation = billingAddressSchema.safeParse({
      billingAddress: {
        ...data.billingAddress,
        country,
        cep: addressCep,
      },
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
        cep: addressCep.replace(/\D/g, ''),
        country,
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
      setIsPaymentModalOpen(true);
    });
  };

  const onConfirmPayment = (method: EPaymentMethod, cardData?: ICardData) => {
    setPendingPaymentMethod(method);
    setPendingCardData(cardData);
    setIsPaymentModalOpen(false);
    setIsConfirmModalOpen(true);
  };

  const onEditOrder = () => {
    setIsConfirmModalOpen(false);
    setIsPaymentModalOpen(true);
  };

  const onFinalizeOrder = () => {
    if (!pendingAddress) return;
    setIsConfirmModalOpen(false);

    const cpfDoc = profile.documents.find((d) => d.typeDocument === 'CPF');
    const cpfNumber = (cpfDoc?.valueDocument ?? '').replace(/\D/g, '');

    if (!cpfNumber) {
      openAlert(messages.error.cpfRequired, 'error');
      return;
    }

    const identification = {
      type: 'CPF',
      number: cpfNumber,
    };

    if (
      pendingPaymentMethod === EPaymentMethod.CREDIT ||
      pendingPaymentMethod === EPaymentMethod.DEBIT
    ) {
      if (!pendingCardData) return;
      const [expMonth, expYear] = pendingCardData.cardExpiration.split('/');
      const payment: IMercadoPagoPayment = {
        paymentType: 'card',
        cardNumber: pendingCardData.cardNumber.replace(/\D/g, ''),
        cardholderName: pendingCardData.cardName,
        cardExpirationMonth: expMonth,
        cardExpirationYear: expYear,
        securityCode: pendingCardData.cardCvv,
        installments: 1,
        payer: { email: profile.email, identification },
      };
      buyProduct(pendingAddress, pendingQuantity, payment);
      return;
    }

    if (pendingPaymentMethod === EPaymentMethod.PIX) {
      const payment: IMercadoPagoPayment = {
        paymentType: 'pix',
        payer: { email: profile.email, identification },
      };
      buyProduct(pendingAddress, pendingQuantity, payment);
      return;
    }

    if (pendingPaymentMethod === EPaymentMethod.BOLETO) {
      const defaultBilling = billingAddresses.find((b) => b.isDefault) ?? billingAddresses[0];
      const payment: IMercadoPagoPayment = {
        paymentType: 'boleto',
        payer: {
          email: profile.email,
          identification,
          firstName: profile.firstName,
          lastName: profile.lastName,
          address: {
            zipCode: (defaultBilling?.cep ?? pendingAddress.cep).replace(/\D/g, ''),
            streetName: defaultBilling?.street ?? pendingAddress.street,
            streetNumber: defaultBilling?.number ?? pendingAddress.number,
            neighborhood: defaultBilling?.neighborhood ?? pendingAddress.neighborhood,
            city: defaultBilling?.city ?? pendingAddress.city,
            federalUnit: defaultBilling?.state ?? pendingAddress.state,
          },
        },
      };
      buyProduct(pendingAddress, pendingQuantity, payment);
    }
  };

  return {
    control,
    addToCart,
    onBuy,
    isAddressModalOpen,
    setIsAddressModalOpen,
    isPaymentModalOpen,
    setIsPaymentModalOpen,
    isConfirmModalOpen,
    setIsConfirmModalOpen,
    pendingQuantity,
    pendingAddress,
    pendingPaymentMethod,
    pendingCardData,
    productPrice,
    onConfirmPayment,
    onEditOrder,
    onFinalizeOrder,
    addressControl,
    addressErrors,
    disableFields,
    billingControl,
    billingErrors,
    billingDisableFields,
    isBillingModalOpen,
    setIsBillingModalOpen,
    onSubmitBillingAddress,
    onSubmitAddressAndBuy,
    paymentResult,
    isResultModalOpen,
    setIsResultModalOpen,
  };
};
