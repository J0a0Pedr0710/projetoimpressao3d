import { messages } from '@/assets/messages';
import { SecureField } from '@/features/cart/atoms/secureField';
import { CARD_FIELD_IDS } from '@/features/cart/hooks/useCardForm';
import { Text } from '@/features/shared/atoms/text';
import { Input } from '@/features/shared/molecules/input';
import { Select } from '@/features/shared/molecules/select';
import { formatNumberToPrice } from '@/utils/format/formatPrice';

import { CardPaymentFormWrapper } from './style';
import type { ICardPaymentForm } from './types';

const installmentLabel = (option: ICardPaymentForm['installmentOptions'][number]) =>
  option.installmentRate === 0
    ? messages.texts.installmentsWithoutInterest(
        option.installments,
        formatNumberToPrice(option.installmentAmount),
      )
    : messages.texts.installmentsWithInterest(
        option.installments,
        formatNumberToPrice(option.installmentAmount),
        formatNumberToPrice(option.totalAmount),
      );

export const CardPaymentForm = ({
  cardholderName,
  onChangeCardholderName,
  installmentOptions,
  installments,
  onChangeInstallments,
  isLoadingInstallments,
  showInstallments,
  isReady,
  error,
}: ICardPaymentForm) => (
  <CardPaymentFormWrapper aria-busy={!isReady}>
    <Input
      label={messages.labels.cardholderName}
      isFullWidth
      isRequired
      value={cardholderName}
      onChange={(event) => onChangeCardholderName(event.target.value)}
      autoComplete="cc-name"
    />
    <SecureField containerId={CARD_FIELD_IDS.cardNumber} label={messages.labels.cardNumber} />
    <SecureField
      containerId={CARD_FIELD_IDS.expirationDate}
      label={messages.labels.cardExpiration}
    />
    <SecureField containerId={CARD_FIELD_IDS.securityCode} label={messages.labels.securityCode} />

    {showInstallments && (
      <Select
        label={messages.labels.installments}
        width="full"
        isSearchable={false}
        isLoading={isLoadingInstallments}
        disabled={installmentOptions.length === 0}
        value={installments ?? undefined}
        options={installmentOptions.map((option) => ({
          value: option.installments,
          label: installmentLabel(option),
        }))}
        onChange={(option) => {
          if (option) onChangeInstallments(Number(option.value));
        }}
      />
    )}

    <Text size="xs" textColor="neutral600">
      {messages.texts.securePaymentInfo}
    </Text>
    {error && (
      <Text size="sm" textColor="error" role="alert">
        {error}
      </Text>
    )}
  </CardPaymentFormWrapper>
);
