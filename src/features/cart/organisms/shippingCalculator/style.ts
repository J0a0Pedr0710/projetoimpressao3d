import styled from 'styled-components';

export const ShippingCalculatorWrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[3]};
`;

export const ShippingCepForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[2]};

  @media (min-width: ${({ theme }) => theme.screen.sm}) {
    flex-direction: row;
    align-items: flex-end;
  }
`;

export const ShippingOptionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[2]};
`;
