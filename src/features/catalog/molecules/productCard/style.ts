import styled from 'styled-components';

export const ProductCardWrapper = styled.button`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[3]};
  border: 1px solid ${({ theme }) => theme.colors.neutral500};
  border-radius: ${({ theme }) => theme.size[2]};
  padding: ${({ theme }) => theme.size[4]};
  box-shadow: ${({ theme }) => theme.shadow[1]};
  width: 100%;
  background: ${({ theme }) => theme.colors.neutral50};
  text-align: left;
  cursor: pointer;
`;

export const ProductCardImg = styled.img`
  width: 100%;
  height: ${({ theme }) => theme.size[20]};
  object-fit: cover;
  border-radius: ${({ theme }) => theme.size[1]};
`;
