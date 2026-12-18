export enum ETransactionStatus {
  REFUNDED = 'REFUNDED',
  WAITING_PAYMENT = 'WAITING_PAYMENT',
  PAYMENT_CONFIRMED = 'PAYMENT_CONFIRMED',
  PAYMENT_ERROR = 'PAYMENT_ERROR',
  PAYMENT_NOT_CONFIRMED = 'PAYMENT_NOT_CONFIRMED',
  PAYMENT_CANCELLED = 'PAYMENT_CANCELLED',
}

export enum EPermissions {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export enum ETypeDocuments {
  CPF = 'CPF',
  CNPJ = 'CNPJ',
}

export enum EPaymentMethod {
  CREDIT = 'CREDIT',
  DEBIT = 'DEBIT',
  PIX = 'PIX',
  BOLETO = 'BOLETO',
}
