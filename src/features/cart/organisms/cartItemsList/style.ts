import styled from 'styled-components';

export const CartItemsListWrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[3]};
`;
