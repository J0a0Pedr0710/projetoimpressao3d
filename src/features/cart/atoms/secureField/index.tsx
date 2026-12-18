import { SecureFieldContainer, SecureFieldLabel, SecureFieldWrapper } from './style';
import type { ISecureField } from './types';

export const SecureField = ({ containerId, label }: ISecureField) => (
  <SecureFieldWrapper>
    <SecureFieldLabel htmlFor={containerId}>{label}</SecureFieldLabel>
    <SecureFieldContainer id={containerId} data-testid={containerId} />
  </SecureFieldWrapper>
);
