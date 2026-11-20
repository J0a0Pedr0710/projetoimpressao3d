import { StyledBannerImg } from '@/features/signIn/atoms/bannerImg/style';
import type { IBannerImg } from '@/features/signIn/atoms/bannerImg/types';

export const BannerImg = ({ ...props }: IBannerImg) => {
  return <StyledBannerImg {...props} />;
};
