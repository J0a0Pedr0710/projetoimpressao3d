import styled from 'styled-components';

export const CardPaymentFormWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.size[3]};

  @media (min-width: ${({ theme }) => theme.screen.sm}) {
    grid-template-columns: 1fr 1fr;

    & > :first-child,
    & > :nth-child(2),
    & > :last-child {
      grid-column: 1 / -1;
    }
  }
`;
