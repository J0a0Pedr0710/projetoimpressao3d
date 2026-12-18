import styled from 'styled-components';

export const MyOrdersStyle = styled.div`
  display: flex;
  flex-direction: row;
`;

export const Divider = styled.div`
  @media (min-width: ${({ theme }) => theme.screen.sm}) {
    width: 200px;
    border: 3px solid ${({ theme }) => theme.colors.primary900};
    border-radius: ${({ theme }) => theme.size[2]};
    background: ${({ theme }) => theme.colors.neutral500};
  }

  @media (max-width: ${({ theme }) => theme.screen.sm}) {
    display: none;
  }
`;

export const MyOrdersSummaryHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.size[4]};
`;

export const MyOrdersWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[6]};
`;

export const MyOrdersSummaryHeading = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.size[3]};
  min-width: 0;
`;

export const MyOrderSummarySectionWrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[6]};
  min-width: 0;
  width: 100%;
  padding: ${({ theme }) => theme.size[6]};
  background: ${({ theme }) => theme.colors.neutral50};
`;
