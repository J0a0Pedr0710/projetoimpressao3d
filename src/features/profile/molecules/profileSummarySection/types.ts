import type { ReactNode } from 'react';

import type { IIcon } from '@/features/shared/atoms/icons/types';

export type IProfileSummarySectionProps = {
  children: ReactNode;
  icon?: IIcon['icon'];
  title?: string;
  actionLabel?: string;
  onAction?: () => void;
};
