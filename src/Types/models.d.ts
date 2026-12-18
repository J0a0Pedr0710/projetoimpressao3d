declare module 'models' {
  type IUser = {
    email: string;
    exp: number;
    firstName: string;
    lastName: string;
    iat: number;
    isActive: boolean;
    isMain: boolean;
    registerNumber: string;
    permissions: string[];
    userId: string;
  };

  type IAddress = {
    id?: string;
    isDefault?: boolean;
    cep: string;
    city: string;
    complement?: string;
    country: string;
    neighborhood: string;
    number: string;
    shortState: string;
    state: string;
    street: string;
  };

  type IProfile = {
    id: string;
    address: IAddress;
    addresses?: IAddress[];
    wallet: number;
    active: boolean;
    name: string;
    userName: string;
    email: string;
    access: string;
    telephone: string;
    ddi: string;
    documents: {
      typeDocument: ETypeDocuments | null;
      valueDocument: string | null;
    }[];
    createdAt: Date;
    firstName: string;
    lastName: string;
    tokenAPI?: string;
    favorites: string[];
  };

  type INotificationMessage = {
    id: string;
    title: string;
    message: string;
    type: string;
    date: Date;
    isRead: boolean;
  };

  type INotification = {
    isNotify: boolean;
    messages: INotificationMessage[];
  };

  type IBillingAddress = {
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

  type IOrderItem = {
    productId: string;
    quantity: number;
    price: number;
    name: string;
    imgUrl?: string | null;
  };

  /** Status do pagamento (Mercado Pago), mapeado no back-end. */
  type IPaymentStatus =
    'pending' | 'in_process' | 'paid' | 'rejected' | 'canceled' | 'refunded' | 'charged_back';

  /** Status operacional (separação/envio), independente do pagamento. */
  type IFulfillmentStatus = 'unfulfilled' | 'preparing' | 'shipped' | 'delivered' | 'returned';

  type IPaymentType = 'card' | 'pix' | 'boleto';

  type IOrderShipping = {
    serviceId: number;
    serviceName: string;
    companyName: string | null;
    price: number;
    deliveryTime: number | null;
  };

  type IOrderPayment = {
    id: string | null;
    methodId: string | null;
    type: IPaymentType | null;
    statusDetail: string | null;
    installments: number | null;
    pixQrCode: string | null;
    pixQrCodeBase64: string | null;
    ticketUrl: string | null;
    boletoBarCode: string | null;
    boletoDigitableLine: string | null;
    expiresAt: string | null;
    requiresReview: boolean;
  };

  type IOrder = {
    id: string;
    userId: string;
    shippingAddress: {
      cep: string;
      street: string;
      number: string;
      complement?: string | null;
      neighborhood: string;
      city: string;
      state: string;
    };
    items: IOrderItem[];
    subtotal: number;
    shippingCost: number;
    shipping: IOrderShipping | null;
    total: number;
    /** Igual a paymentStatus; mantido por compatibilidade. */
    status: IPaymentStatus;
    paymentStatus: IPaymentStatus;
    fulfillmentStatus: IFulfillmentStatus;
    payment: IOrderPayment;
    created_at: string | null;
    updated_at: string | null;
  };

  type ICartLine = {
    productId: string;
    name: string;
    imgUrl: string | null;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
    available: boolean;
    hasShippingData: boolean;
  };

  type ICart = {
    items: ICartLine[];
    subtotal: number;
    hasUnavailableItems: boolean;
  };

  type IShippingOption = {
    serviceId: number;
    name: string;
    companyName: string | null;
    companyPicture: string | null;
    price: number;
    deliveryTime: number | null;
  };

  type IInstallmentOption = {
    installments: number;
    installmentAmount: number;
    totalAmount: number;
    installmentRate: number;
    recommendedMessage: string | null;
  };

  type IInstallmentPlan = {
    paymentMethodId: string;
    paymentTypeId: string;
    issuerId: string | null;
    issuerName: string | null;
    options: IInstallmentOption[];
  };

  type IProduct = {
    id: string;
    name: string;
    description: string;
    price: number;
    imgUrl: string | null;
    active: boolean;
    /** kg */
    weight?: number | null;
    /** cm */
    width?: number | null;
    height?: number | null;
    length?: number | null;
    created_at: string | null;
  };
}
