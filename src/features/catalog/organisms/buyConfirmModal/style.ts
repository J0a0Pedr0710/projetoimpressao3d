import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[5]};
  width: 90vw;
  background: ${({ theme }) => theme.colors.neutral50};
  border: 1px solid ${({ theme }) => theme.colors.neutral500};
  border-radius: ${({ theme }) => theme.size[2]};
  padding: ${({ theme }) => theme.size[6]};

  @media (min-width: ${({ theme }) => theme.screen.sm}) {
    width: 32rem;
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

export const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[2]};
  padding: ${({ theme }) => theme.size[4]};
  border: 1px solid ${({ theme }) => theme.colors.neutral400};
  border-radius: ${({ theme }) => theme.size[2]};
`;

export const SectionTitle = styled.span`
  font-weight: 700;
  font-size: ${({ theme }) => theme.size[4]};
  color: ${({ theme }) => theme.colors.neutral700};
`;

export const Row = styled.div`
  display: flex;
  justify-content: space-between;
  gap: ${({ theme }) => theme.size[3]};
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
