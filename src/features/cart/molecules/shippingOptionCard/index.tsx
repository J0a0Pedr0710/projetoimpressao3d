import { messages } from '@/assets/messages';
import { Text } from '@/features/shared/atoms/text';
import { formatNumberToPrice } from '@/utils/format/formatPrice';

import { ShippingCompanyImg, ShippingOptionInfo, ShippingOptionLabel } from './style';
import type { IShippingOptionCard } from './types';

export const ShippingOptionCard = ({ option, isSelected, onSelect }: IShippingOptionCard) => (
  <ShippingOptionLabel $isSelected={isSelected}>
    <input
      type="radio"
      name="shipping-option"
      value={option.serviceId}
      checked={isSelected}
      onChange={() => onSelect(option.serviceId)}
    />
    {option.companyPicture && (
      <ShippingCompanyImg src={option.companyPicture} alt={option.companyName ?? option.name} />
    )}
    <ShippingOptionInfo>
      <Text isBold>
        {option.companyName ? `${option.companyName} · ${option.name}` : option.name}
      </Text>
      {option.deliveryTime != null && (
        <Text size="sm" textColor="neutral600">
          {messages.texts.deliveryTime(option.deliveryTime)}
        </Text>
      )}
    </ShippingOptionInfo>
    <Text isBold>{formatNumberToPrice(option.price)}</Text>
  </ShippingOptionLabel>
);
