import styled from 'styled-components';

export const ShippingOptionLabel = styled.label<{ $isSelected: boolean }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.size[3]};
  padding: ${({ theme }) => theme.size[3]};
  border: 1px solid
    ${({ theme, $isSelected }) => ($isSelected ? theme.colors.primary600 : theme.colors.neutral500)};
  border-radius: ${({ theme }) => theme.size[2]};
  background: ${({ theme, $isSelected }) =>
    $isSelected ? theme.colors.primary50 : theme.colors.neutral50};
  cursor: pointer;
`;

export const ShippingOptionInfo = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`;

export const ShippingCompanyImg = styled.img`
  height: ${({ theme }) => theme.size[6]};
  max-width: ${({ theme }) => theme.size[20]};
  object-fit: contain;
`;
