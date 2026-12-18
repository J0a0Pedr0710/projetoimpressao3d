import { toPattern } from 'vanilla-masker';

import { messages } from '@/assets/messages';
import { ShippingOptionCard } from '@/features/cart/molecules/shippingOptionCard';
import { Button } from '@/features/shared/atoms/button';
import { Text } from '@/features/shared/atoms/text';
import { Title } from '@/features/shared/atoms/title';
import { Input } from '@/features/shared/molecules/input';

import { ShippingCalculatorWrapper, ShippingCepForm, ShippingOptionsList } from './style';
import type { IShippingCalculator } from './types';

export const ShippingCalculator = ({
  cep,
  onChangeCep,
  onCalculate,
  isLoading,
  error,
  options,
  selectedServiceId,
  onSelect,
}: IShippingCalculator) => (
  <ShippingCalculatorWrapper>
    <Title isBold size="lg">
      {messages.titles.shipping}
    </Title>
    <ShippingCepForm
      onSubmit={(event) => {
        event.preventDefault();
        onCalculate();
      }}
    >
      <Input
        label={messages.texts.deliveryCep}
        value={cep}
        mask={(value) => toPattern(value, '99999-999')}
        onChange={(event) => onChangeCep(event.target.value)}
        inputMode="numeric"
        autoComplete="postal-code"
        status={error ? 'error' : 'default'}
      />
      <Button type="submit" variant="secondary" isLoading={isLoading} disabled={isLoading}>
        {messages.texts.calculateShipping}
      </Button>
    </ShippingCepForm>

    {error && (
      <Text size="sm" textColor="error" role="alert">
        {error}
      </Text>
    )}

    {options.length > 0 && (
      <ShippingOptionsList role="radiogroup" aria-label={messages.texts.chooseShipping}>
        {options.map((option) => (
          <ShippingOptionCard
            key={option.serviceId}
            option={option}
            isSelected={option.serviceId === selectedServiceId}
            onSelect={onSelect}
          />
        ))}
      </ShippingOptionsList>
    )}
  </ShippingCalculatorWrapper>
);
