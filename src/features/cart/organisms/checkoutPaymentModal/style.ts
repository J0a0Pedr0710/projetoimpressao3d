import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[5]};
  width: 90vw;
  max-height: 90vh;
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.neutral50};
  border: 1px solid ${({ theme }) => theme.colors.neutral500};
  border-radius: ${({ theme }) => theme.size[2]};
  padding: ${({ theme }) => theme.size[6]};

  @media (min-width: ${({ theme }) => theme.screen.sm}) {
    width: 34rem;
  }
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const CloseButton = styled.button`
  display: flex;
  padding: ${({ theme }) => theme.size[1]};
  border: none;
  background: none;
  cursor: pointer;
`;

export const PaymentMethodSelector = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.size[2]};

  @media (min-width: ${({ theme }) => theme.screen.sm}) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const PaymentMethodButton = styled.button<{ $isSelected: boolean }>`
  padding: ${({ theme }) => theme.size[3]};
  border: 1px solid
    ${({ theme, $isSelected }) => ($isSelected ? theme.colors.primary600 : theme.colors.neutral500)};
  border-radius: ${({ theme }) => theme.size[2]};
  background: ${({ theme, $isSelected }) =>
    $isSelected ? theme.colors.primary50 : theme.colors.neutral50};
  font-weight: ${({ $isSelected }) => ($isSelected ? 700 : 400)};
  cursor: pointer;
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
