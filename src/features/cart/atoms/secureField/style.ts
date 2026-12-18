import styled from 'styled-components';

export const SecureFieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.size[1]};
  width: 100%;
`;

export const SecureFieldLabel = styled.label`
  font-size: ${({ theme }) => theme.size[3.5]};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.neutral650};
`;

export const SecureFieldContainer = styled.div`
  height: ${({ theme }) => theme.size[9]};
  padding: 0 ${({ theme }) => theme.size[2]};
  border: 1px solid ${({ theme }) => theme.colors.neutral500};
  border-radius: ${({ theme }) => theme.size[1]};
  background: ${({ theme }) => theme.colors.neutral50};

  & iframe {
    width: 100%;
    height: 100%;
  }
`;
