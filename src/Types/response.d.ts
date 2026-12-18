import type {
  ICart,
  IInstallmentPlan,
  INotification,
  IOrder,
  IPaymentStatus,
  IPaymentType,
  IProduct,
  IShippingOption,
} from 'models';

import type { ETypeDocuments } from '@/types/enum';
import type { IDocuments } from '@/types/props';

declare module 'response' {
  type ISignInResponse = {
    token: string;
    confirmed?: boolean;
  };

  type IFile = {
    id: string;
    name: string;
    file: File;
    key: string;
    status: 'error' | number;
    type: string;
  };

  type IFormatDate = {
    dateString?: Date | string | null;
    hasHours?: boolean;
  };

  type ICepResponse = {
    zipCode: string;
    city: string;
    state: string;
    country: string;
    street: string;
    neighborhood: string;
    stateAbbreviation: string;
  };

  type ICartResponse = {
    cart: ICart;
  };

  type IShippingQuoteResponse = {
    cep: string;
    subtotal: number;
    options: IShippingOption[];
  };

  type IOrdersResponse = {
    orders: IOrder[];
  };

  type IOrderResponse = {
    order: IOrder;
  };

  type ICreateOrderResponse = IOrderResponse;

  type IInstallmentsResponse = {
    amount: number;
    plans: IInstallmentPlan[];
  };

  type IProfileResponse = {
    id?: string;
    _id?: string | { $oid: string };
    firstName: string;
    lastName: string;
    email: string;
    ddi?: string;
    telephone?: string;
    birth_date?: string | null;
    permissions: string[];
    active: boolean;
    created_at: string | { $date: string } | null;
    updated_at: string | { $date: string } | null;
    documents: IDocuments[];
    notifications?: INotification;
    address?: IProfileAddressResponse;
    addresses?: IProfileAddressResponse[];
    imgProfile?: string;
    favorites?: string[];
    tokenAPI?: string;
  };

  type IProfileAddressResponse = {
    id?: string;
    _id?: string | { $oid: string };
    cep?: string;
    street?: string;
    number?: string;
    complement?: string;
    neighborhood?: string;
    city?: string;
    state?: string;
    country?: string;
    short_state?: string;
    isDefault?: boolean;
  };

  type IBillingAddressResponse = {
    id: string | null;
    name: string | null;
    telephone: string | null;
    cep: string | null;
    country: string | null;
    street: string | null;
    number: string | null;
    complement: string | null;
    neighborhood: string | null;
    city: string | null;
    state: string | null;
    isDefault: boolean;
  };

  type IForgotPasswordResponse = {
    success: boolean;
    email: string;
  };

  type IUpdatePasswordResponse = {
    success: boolean;
    message: string;
  };

  type ISignUpResponse = {
    created: boolean;
  };

  type IConfirmAccountResponse = {
    confirmed: boolean;
    token: string;
  };

  type IFormatDocumentByType = {
    document: string;
    type: ETypeDocuments;
  };

  type IProfileUpdateResponse = {
    message: string;
  };

  type IProfileUpdateResponse = {
    message: string;
  };

  type ILocationZipCodeResponse = {
    city: string;
    country: string;
    countryAbbreviation: string;
    created_at: string;
    latitude: string;
    longitude: string;
    neighborhood: string;
    state: string;
    stateAbbreviation: string;
    street: string;
    updated_at: string;
    zipCode: string;
    __v: number;
    ibgeCode?: string;
  };

  type IProductResponse = {
    product: IProduct;
  };

  type IProductsResponse = {
    products: IProduct[];
  };

  type IPaymentResponse = {
    payment: {
      paymentId: string;
      paymentType: IPaymentType;
      paymentMethodId: string;
      status: IPaymentStatus;
      statusDetail: string | null;
      installments: number | null;
      pixQrCode: string | null;
      pixQrCodeBase64: string | null;
      ticketUrl: string | null;
      boletoBarCode: string | null;
      boletoDigitableLine: string | null;
      expiresAt: string | null;
    };
  };

  type IApiError = {
    message: string | null;
    code: string | null;
    status: number | null;
    currentTotal?: number;
    productNames?: string[];
  };
}
