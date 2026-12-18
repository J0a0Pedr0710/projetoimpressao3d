import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import type { IOrder, IShippingOption } from 'models';
import type { ICreateOrderAddress } from 'props';
import type { IApiError } from 'response';

import { messages } from '@/assets/messages';
import { useApp, useBillingAddress, useCart, useProfile } from '@/contexts';
import { cartController } from '@/controllers/cartController';
import { getDefaultProfileAddress } from '@/utils/services/getDefaultProfileAddress';
import { verifyCep } from '@/utils/verify/verifyCep';

const onlyDigits = (value: string | null | undefined) => (value ?? '').replace(/\D/g, '');
const toCents = (value: number) => Math.round(value * 100);

type IUseCartPage = {
  onOrderCreated: (order: IOrder) => void;
};

export const useCartPage = ({ onOrderCreated }: IUseCartPage) => {
  const { openAlert, setLoading } = useApp();
  const { cart, isLoadingCart, refreshCart, updateItemQuantity, removeItem } = useCart();
  const { profile } = useProfile();
  const { billingAddresses } = useBillingAddress();

  const deliveryAddress = useMemo(() => {
    const addresses = profile?.addresses?.length
      ? profile.addresses
      : profile?.address
        ? [{ ...profile.address, isDefault: true }]
        : [];
    return getDefaultProfileAddress(addresses) ?? null;
  }, [profile]);

  const [cep, setCep] = useState('');
  const [quotedCep, setQuotedCep] = useState<string | null>(null);
  const [shippingOptions, setShippingOptions] = useState<IShippingOption[]>([]);
  const [selectedServiceId, setSelectedServiceId] = useState<number | null>(null);
  const [isQuoting, setIsQuoting] = useState(false);
  const [shippingError, setShippingError] = useState<string | null>(null);
  const checkoutKey = useRef<string | null>(null);

  const cartSignature = useMemo(
    () => cart?.items.map((item) => `${item.productId}:${item.quantity}`).join('|') ?? '',
    [cart],
  );

  useEffect(() => {
    setShippingOptions([]);
    setSelectedServiceId(null);
    setQuotedCep(null);
    checkoutKey.current = null;
  }, [cartSignature]);

  const quoteShipping = useCallback(
    async (cepToQuote: string = cep) => {
      const cleanCep = onlyDigits(cepToQuote);
      if (!verifyCep({ cep: cleanCep, shortCountry: 'BR' })) {
        setShippingError(messages.errors.zipCodeError);
        return;
      }

      setIsQuoting(true);
      setShippingError(null);
      try {
        const response = await cartController.quoteShipping(cleanCep);
        setShippingOptions(response.options);
        setQuotedCep(response.cep);
        setSelectedServiceId((current) =>
          response.options.some((option) => option.serviceId === current)
            ? current
            : (response.options[0]?.serviceId ?? null),
        );
        if (response.options.length === 0) setShippingError(messages.errors.noShippingOptions);
      } catch (error) {
        const apiError = error as IApiError;
        setShippingOptions([]);
        setQuotedCep(null);
        setSelectedServiceId(null);
        const names = apiError?.productNames?.length
          ? ` (${apiError.productNames.join(', ')})`
          : '';
        setShippingError(`${apiError?.message ?? messages.errors.shippingQuoteError}${names}`);
      } finally {
        setIsQuoting(false);
      }
    },
    [cep],
  );

  const selectedShipping =
    shippingOptions.find((option) => option.serviceId === selectedServiceId) ?? null;
  const subtotal = cart?.subtotal ?? 0;
  const total =
    (toCents(subtotal) + (selectedShipping ? toCents(selectedShipping.price) : 0)) / 100;
  const hasItems = Boolean(cart?.items.length);

  const createOrder = async (address: ICreateOrderAddress) => {
    if (!selectedShipping) return;
    checkoutKey.current ??= crypto.randomUUID();

    setLoading(true);
    try {
      const { order } = await cartController.createOrder({
        address: {
          cep: onlyDigits(address.cep),
          street: address.street,
          number: address.number,
          complement: address.complement ?? '',
          neighborhood: address.neighborhood,
          city: address.city,
          state: address.state,
        },
        shippingServiceId: selectedShipping.serviceId,
        expectedTotal: total,
        checkoutKey: checkoutKey.current,
      });
      checkoutKey.current = null;
      void refreshCart();
      onOrderCreated(order);
    } catch (error) {
      const apiError = error as IApiError;
      if (apiError?.code === 'PriceChangedError') {
        openAlert(messages.errors.priceChanged, 'warning');
        checkoutKey.current = null;
        await refreshCart();
        await quoteShipping(quotedCep ?? cep);
        return;
      }
      if (apiError?.code === 'ShippingOptionUnavailableError') {
        await quoteShipping(quotedCep ?? cep);
      }
      openAlert(apiError?.message ?? messages.errors.unknownError, 'error');
    } finally {
      setLoading(false);
    }
  };

  const startCheckout = async (): Promise<'address' | 'billing' | 'done' | 'blocked'> => {
    if (!cart || !hasItems) return 'blocked';
    if (cart.hasUnavailableItems) {
      openAlert(messages.errors.cartHasUnavailableItems, 'error');
      return 'blocked';
    }
    if (!selectedShipping || !quotedCep) {
      openAlert(messages.errors.selectShippingOption, 'error');
      return 'blocked';
    }

    const hasCpf = profile.documents?.some(
      (doc) => doc.typeDocument === 'CPF' && onlyDigits(doc.valueDocument).length === 11,
    );
    if (!hasCpf) {
      openAlert(messages.errors.cpfRequired, 'error');
      return 'blocked';
    }

    if (!deliveryAddress || onlyDigits(deliveryAddress.cep) !== quotedCep) return 'address';
    if (billingAddresses.length === 0) return 'billing';

    await createOrder(deliveryAddress as ICreateOrderAddress);
    return 'done';
  };

  const changeQuantity = (productId: string, quantity: number) => {
    if (!Number.isSafeInteger(quantity) || quantity < 1) return;
    void updateItemQuantity(productId, quantity);
  };

  return {
    cart,
    isLoadingCart,
    hasItems,
    cep,
    setCep,
    quotedCep,
    quoteShipping,
    isQuoting,
    shippingError,
    shippingOptions,
    selectedServiceId,
    setSelectedServiceId,
    selectedShipping,
    subtotal,
    total,
    deliveryAddress,
    changeQuantity,
    removeItem: (productId: string) => void removeItem(productId),
    startCheckout,
    createOrder,
  };
};
