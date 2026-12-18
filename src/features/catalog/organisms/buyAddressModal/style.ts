import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[6]};
  width: 90vw;
  max-height: 90vh;
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.neutral50};
  border: 1px solid ${({ theme }) => theme.colors.neutral500};
  border-radius: ${({ theme }) => theme.size[2]};
  padding: ${({ theme }) => theme.size[6]};

  @media (min-width: ${({ theme }) => theme.screen.sm}) {
    width: 40.725rem;
  }

  @media (min-width: ${({ theme }) => theme.screen.md}) {
    width: 50.875rem;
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

export const Footer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[2]};

  @media (min-width: ${({ theme }) => theme.screen.sm}) {
    flex-direction: row;
    justify-content: flex-end;
  }
`;
