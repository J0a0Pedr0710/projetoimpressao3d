import styled from 'styled-components';

export const CartPageWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.size[6]};

  @media (min-width: ${({ theme }) => theme.screen.md}) {
    grid-template-columns: 2fr 1fr;
    align-items: start;
  }
`;

export const CartMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[4]};
`;

export const CartAside = styled.aside`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[4]};
  padding: ${({ theme }) => theme.size[4]};
  border: 1px solid ${({ theme }) => theme.colors.neutral500};
  border-radius: ${({ theme }) => theme.size[2]};
  background: ${({ theme }) => theme.colors.neutral50};

  @media (min-width: ${({ theme }) => theme.screen.md}) {
    position: sticky;
    top: ${({ theme }) => theme.size[4]};
  }
`;

export const EmptyCart = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.size[4]};
  padding: ${({ theme }) => theme.size[10]} 0;
`;
