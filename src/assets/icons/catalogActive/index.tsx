import type { IIconStyle } from 'components';
import { useTheme } from 'styled-components';

export const catalogActive = ({ color, size, ...props }: IIconStyle) => {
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
      <g clipPath="url(#clip0_116_24)">
        <path
          fill={color ? theme.colors[color] : undefined}
          d="M5 1.05V20.22L1 22.64V3.87c0-.57.32-1.08.84-1.35zM6 1.05 10 2.93V22.6L6 20.22zM11 2.83 21.34 1.02A1.4 1.4 0 0 1 23 2.41V21.15L11 22.91zM12.98 5.67 21 4.13v1.02l-8.02 1.54zm0 9.07L21 13.2v-1.02l-8.02 1.54zm0-4L21 9.2V8.18l-8.02 1.54zm0 8L19 17.59v-1.02l-6.02 1.15z"
        ></path>
      </g>
      <defs>
        <clipPath id="clip0_116_24">
          <path fill="#fff" d="M0 0h24v24H0z"></path>
        </clipPath>
      </defs>
    </svg>
  );
};
