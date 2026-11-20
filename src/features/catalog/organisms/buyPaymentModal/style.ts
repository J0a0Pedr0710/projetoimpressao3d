import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[5]};
  width: 90vw;
  background: ${({ theme }) => theme.colors.neutral50};
  border: 1px solid ${({ theme }) => theme.colors.neutral500};
  border-radius: ${({ theme }) => theme.size[2]};
  padding: ${({ theme }) => theme.size[6]};

  @media (min-width: ${({ theme }) => theme.screen.sm}) {
    width: 32rem;
  }
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const CloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.size[1]};
  border: none;
  background: none;
  cursor: pointer;
`;

export const Summary = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[3]};
  padding: ${({ theme }) => theme.size[4]};
  border: 1px solid ${({ theme }) => theme.colors.neutral400};
  border-radius: ${({ theme }) => theme.size[2]};
`;

export const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: ${({ theme }) => theme.size[3]};
`;

export const PaymentMethodSelector = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${({ theme }) => theme.size[2]};
`;

export const PaymentMethodButton = styled.button<{ $isSelected: boolean }>`
  padding: ${({ theme }) => theme.size[3]};
  border-radius: ${({ theme }) => theme.size[2]};
  border: 2px solid
    ${({ theme, $isSelected }) =>
      $isSelected ? theme.colors.primary500 : theme.colors.neutral400};
  background: ${({ theme, $isSelected }) =>
    $isSelected ? theme.colors.primary100 : theme.colors.neutral50};
  cursor: pointer;
  font-weight: ${({ $isSelected }) => ($isSelected ? 700 : 400)};
  transition: border-color 0.2s, background 0.2s;
`;

export const PaymentFields = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.size[3]};

  @media (min-width: ${({ theme }) => theme.screen.sm}) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const PaymentInfo = styled.div`
  padding: ${({ theme }) => theme.size[4]};
  border-radius: ${({ theme }) => theme.size[2]};
  background: ${({ theme }) => theme.colors.neutral100};
  border: 1px solid ${({ theme }) => theme.colors.neutral300};
`;

export const Footer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[2]};

  @media (min-width: ${({ theme }) => theme.screen.sm}) {
    flex-direction: row;
    justify-content: flex-end;
  }
`;
