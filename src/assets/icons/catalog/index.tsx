import { useTheme } from 'styled-components';

import type { IIconStyle } from '@/types/components';

export const catalog = ({ color, size, ...props }: IIconStyle) => {
  const theme = useTheme();

  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width={theme.size[size]}
      height={theme.size[size]}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        fill={color ? theme.colors[color] : undefined}
        d="M12.981 5.673 21 4.134v1.022l-8.019 1.539zm0 9.07L21 13.204v-1.022l-8.019 1.539zm0-4L21 9.204V8.182l-8.019 1.539zM24 2.409V22.01l-13.604 1.998-4.895-2.925L.682 24h-.683V3.865c0-.943.547-1.823 1.393-2.241L3.95.361a3.52 3.52 0 0 1 3.1 0l3.201 1.581L21.161.039c.704-.13 1.424.062 1.974.521S24 1.693 24 2.409M6.606 1.258A2.5 2.5 0 0 0 6 1.052v19.165l4 2.389V2.934zM1 22.639l4-2.42V1.052q-.315.063-.606.205L1.836 2.52A1.51 1.51 0 0 0 1 3.865v18.773Zm22-20.23a1.407 1.407 0 0 0-1.661-1.386h-.004L11 2.826v20.082l12-1.762zM12.981 18.743 19 17.587v-1.022l-6.019 1.156z"
      />
    </svg>
  );
};
