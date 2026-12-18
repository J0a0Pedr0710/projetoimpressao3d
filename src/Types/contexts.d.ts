import type { Dispatch, ReactNode, SetStateAction } from 'react';

import type { IBillingAddress, ICart, INotification, IProfile, IUser } from 'models';

import type {
  IBillingAddressInputModel,
  IWalletMenuTransactions,
  IWalletTransactions,
} from '@/types/props';

import type { ETransactionStatus } from './enum';

declare module 'contexts' {
  type IDispatch<T> = Dispatch<SetStateAction<T>>;

  type IProvider = {
    children: ReactNode;
  };

  type IAuthContext = {
    user: IUser;
    setUser: IDispatch<IUser>;
    token: string | undefined;
    setToken: IDispatch<string | undefined>;
    isTokenValid: boolean;
    logout: (redirect?: boolean) => void;
  };

  type IAppContext = {
    loading: boolean;
    setLoading: IDispatch<boolean>;
    layoutMenuOpen: 'notifications' | 'profile' | 'sidebar' | null;
    setLayoutMenuOpen: IDispatch<'notifications' | 'profile' | 'sidebar' | null>;
    openAlert: (message: string, type: 'success' | 'error' | 'warning' | 'info' | 'link') => void;
    isScreenXxs: boolean;
    isScreenXs: boolean;
    isScreenSm: boolean;
    isScreenMd: boolean;
    isScreenLg: boolean;
    isScreenXl: boolean;
    isScreenXl2: boolean;
    isNotifyDeparture: boolean;
    setIsNotifyDeparture: IDispatch<boolean>;
    openNotifyDepartureModal: (message: string, to: string) => void;
    pathname: string;
  };

  type IMainTemplateContext = {
    override: IMainTemplateRouteHandle;
    setOverride: (override: IMainTemplateRouteHandle) => void;
  };

  type ICartContext = {
    cart: ICart | null;
    /** Quantidade total de unidades no carrinho (badge da barra superior). */
    cartCount: number;
    isLoadingCart: boolean;
    refreshCart: () => Promise<ICart | null>;
    setCart: IDispatch<ICart | null>;
    addItem: (productId: string, quantity: number) => Promise<boolean>;
    updateItemQuantity: (productId: string, quantity: number) => Promise<boolean>;
    removeItem: (productId: string) => Promise<boolean>;
  };

  type IProfileContext = {
    notifications: INotification;
    setNotifications: IDispatch<INotification>;
    profile: IProfile;
    setProfile: IDispatch<IProfile>;
    profileUpdate: () => void;
    removeProfileAddress: () => Promise<boolean>;
    imgProfile: string;
    setProfileImg: IDispatch<string>;
    setDefaultAddress: (addressId: string) => Promise<boolean>;
    removeAddress: (addressId: string) => Promise<boolean>;
    addAddress: (data: IProfileAddressDataInputModel) => Promise<boolean>;
  };

  type IBillingAddressContext = {
    billingAddresses: IBillingAddress[];
    setBillingAddresses: IDispatch<IBillingAddress[]>;
    addBillingAddress: (data: IBillingAddressInputModel) => Promise<boolean>;
    removeBillingAddress: (id: string) => Promise<boolean>;
    updateBillingAddress: (id: string, data: IBillingAddressInputModel) => Promise<boolean>;
    setDefaultBillingAddress: (id: string) => Promise<boolean>;
  };

  type ISignUpContext = {
    userEmailForConfirmation: string | null;
    setUserEmail: (email: string) => void;
    clearUserEmail: () => void;
  };

  type ITransactionContext = {
    transactions: IWalletTransactions[];
    setTransactionId: IDispatch<string>;
    setTransactionStatus: IDispatch<ETransactionStatus | undefined>;
    update: (id?: string) => void;
    updateClientTransactions: (clientId: string) => void;
    verifyPaymentStatus: (seconds: number) => void;
    transactionStatus?: ETransactionStatus;
    startDate: Date;
    setStartDate: IDispatch<Date>;
    endDate: Date;
    setEndDate: IDispatch<Date>;
    requestTransactionType: string;
    setRequestTransactionType: IDispatch<string>;
    requestTransactionStatus: string;
    setRequestTransactionStatus: IDispatch<string>;
    clear: () => void;
    setClientId: IDispatch<string | undefined>;
    walletMenuTransactions: IWalletMenuTransactions[];
    setWalletMenuTransactions: IDispatch<IWalletMenuTransactions[]>;
    updateTransactions: () => void;
    isLoading: boolean;
  };
}
