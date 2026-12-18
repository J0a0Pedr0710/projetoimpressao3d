import styled from 'styled-components';

export const TotalsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[2]};
`;

export const TotalsRow = styled.div<{ $isTotal?: boolean }>`
  display: flex;
  justify-content: space-between;
  gap: ${({ theme }) => theme.size[3]};
  padding-top: ${({ theme, $isTotal }) => ($isTotal ? theme.size[2] : '0')};
  border-top: ${({ theme, $isTotal }) =>
    $isTotal ? `1px solid ${theme.colors.neutral400}` : 'none'};
`;
