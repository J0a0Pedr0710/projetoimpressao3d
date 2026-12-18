import type { IPaymentStatus } from 'models';
import styled from 'styled-components';

export const OrderCardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[3]};
  border: 1px solid ${({ theme }) => theme.colors.neutral500};
  border-radius: ${({ theme }) => theme.size[2]};
  padding: ${({ theme }) => theme.size[4]};
  box-shadow: ${({ theme }) => theme.shadow[1]};
  width: 100%;
`;

export const OrderCardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.size[2]};
`;

export const OrderCardItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[2]};
`;

export const OrderCardItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.size[3]};
`;

export const OrderCardItemImg = styled.img`
  width: ${({ theme }) => theme.size[10]};
  height: ${({ theme }) => theme.size[10]};
  object-fit: cover;
  border-radius: ${({ theme }) => theme.size[1]};
  border: 1px solid ${({ theme }) => theme.colors.neutral300};
`;

const NEGATIVE_STATUSES = ['rejected', 'canceled', 'refunded', 'charged_back'];

/** `$status` (transient prop) evita repassar o atributo para o DOM. */
export const StatusBadge = styled.span<{ $status: IPaymentStatus | 'neutral' }>`
  font-size: ${({ theme }) => theme.size[3]};
  font-weight: 600;
  padding: ${({ theme }) => `${theme.size[1]} ${theme.size[3]}`};
  border-radius: ${({ theme }) => theme.size[20]};
  background: ${({ theme, $status }) =>
    $status === 'paid'
      ? theme.colors.success
      : NEGATIVE_STATUSES.includes($status)
        ? theme.colors.error
        : $status === 'neutral'
          ? theme.colors.neutral500
          : theme.colors.warning};
  color: ${({ theme }) => theme.colors.neutral50};
`;

export const OrderCardBadges = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.size[2]};
`;

export const OrderCardSummary = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: ${({ theme }) => theme.size[1]};
`;
