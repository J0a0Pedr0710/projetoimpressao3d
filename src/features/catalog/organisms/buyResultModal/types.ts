export type IPaymentResult =
  | {
      paymentType: 'pix';
      paymentId: string;
      status: string;
      pixQrCode: string;
      pixQrCodeBase64: string;
    }
  | {
      paymentType: 'boleto';
      paymentId: string;
      status: string;
      boletoUrl: string;
      boletoBarCode: string;
    };

export type IBuyResultModal = {
  isOpen: boolean;
  onClose: () => void;
  result: IPaymentResult;
};
