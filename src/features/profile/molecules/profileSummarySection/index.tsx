import type { IProfileSummarySectionProps } from '@/features/profile/molecules/profileSummarySection/types';
import { Button } from '@/features/shared/atoms/button';
import { Icon } from '@/features/shared/atoms/icons';
import { Title } from '@/features/shared/atoms/title';

import { ProfileSummaryHeader, ProfileSummaryHeading, ProfileSummarySectionWrapper } from './style';

export const ProfileSummarySection = ({
  actionLabel,
  children,
  icon,
  onAction,
  title,
}: IProfileSummarySectionProps) => {
  const hasAction = Boolean(actionLabel && onAction);
  const hasHeading = Boolean(icon || title);
  const hasHeader = hasHeading || hasAction;

  return (
    <ProfileSummarySectionWrapper>
      {hasHeader && (
        <ProfileSummaryHeader>
          {hasHeading && (
            <ProfileSummaryHeading>
              {icon && <Icon icon={icon} color="primary600" size={6} />}
              {title && (
                <Title isBold size="lg">
                  {title}
                </Title>
              )}
            </ProfileSummaryHeading>
          )}

          {hasAction && (
            <Button type="button" variant="secondary" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
        </ProfileSummaryHeader>
      )}

      {children}
    </ProfileSummarySectionWrapper>
  );
};
