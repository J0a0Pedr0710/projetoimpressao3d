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

export const QrCodeImg = styled.img`
  width: 12rem;
  height: 12rem;
  align-self: center;
`;

export const CodeBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[2]};
  padding: ${({ theme }) => theme.size[4]};
  background: ${({ theme }) => theme.colors.neutral100};
  border: 1px solid ${({ theme }) => theme.colors.neutral300};
  border-radius: ${({ theme }) => theme.size[2]};
  word-break: break-all;
`;

export const CopyRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.size[2]};
`;

export const CopyButton = styled.button`
  flex-shrink: 0;
  padding: ${({ theme }) => `${theme.size[2]} ${theme.size[3]}`};
  border: 1px solid ${({ theme }) => theme.colors.neutral400};
  border-radius: ${({ theme }) => theme.size[2]};
  background: ${({ theme }) => theme.colors.neutral50};
  cursor: pointer;
  font-size: ${({ theme }) => theme.size[3]};
  white-space: nowrap;

  &:hover {
    background: ${({ theme }) => theme.colors.neutral100};
  }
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
