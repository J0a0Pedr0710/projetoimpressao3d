import styled from 'styled-components';

export const CartItemWrapper = styled.article<{ $unavailable: boolean }>`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: ${({ theme }) => theme.size[4]};
  padding: ${({ theme }) => theme.size[4]};
  border: 1px solid ${({ theme }) => theme.colors.neutral500};
  border-radius: ${({ theme }) => theme.size[2]};
  background: ${({ theme }) => theme.colors.neutral50};
  opacity: ${({ $unavailable }) => ($unavailable ? 0.6 : 1)};

  @media (min-width: ${({ theme }) => theme.screen.sm}) {
    grid-template-columns: auto 1fr auto;
    align-items: center;
  }
`;

export const CartItemImg = styled.img`
  width: ${({ theme }) => theme.size[20]};
  height: ${({ theme }) => theme.size[20]};
  object-fit: cover;
  border-radius: ${({ theme }) => theme.size[1]};
  border: 1px solid ${({ theme }) => theme.colors.neutral300};
`;

export const CartItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[1]};
`;

export const CartItemActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.size[3]};
  grid-column: 1 / -1;

  @media (min-width: ${({ theme }) => theme.screen.sm}) {
    grid-column: auto;
    flex-direction: column;
    align-items: flex-end;
  }
`;

export const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.size[2]};
`;

export const QuantityButton = styled.button`
  width: ${({ theme }) => theme.size[8]};
  height: ${({ theme }) => theme.size[8]};
  border: 1px solid ${({ theme }) => theme.colors.neutral500};
  border-radius: ${({ theme }) => theme.size[1]};
  background: ${({ theme }) => theme.colors.neutral50};
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

export const RemoveButton = styled.button`
  border: none;
  background: none;
  color: ${({ theme }) => theme.colors.error};
  cursor: pointer;
  text-decoration: underline;
`;
