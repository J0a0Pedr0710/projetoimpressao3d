import type { IShippingOption } from 'models';

export type IShippingOptionCard = {
  option: IShippingOption;
  isSelected: boolean;
  onSelect: (serviceId: number) => void;
};
