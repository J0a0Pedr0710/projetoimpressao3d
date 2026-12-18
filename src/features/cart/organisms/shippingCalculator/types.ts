import type { IShippingOption } from 'models';

export type IShippingCalculator = {
  cep: string;
  onChangeCep: (cep: string) => void;
  onCalculate: () => void;
  isLoading: boolean;
  error: string | null;
  options: IShippingOption[];
  selectedServiceId: number | null;
  onSelect: (serviceId: number) => void;
};
