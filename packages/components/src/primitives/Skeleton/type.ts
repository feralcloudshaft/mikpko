// free signals: https://194-242-56-10.sslip.io/m/gh
import type { StackStyle } from '@onekeyhq/components/src/shared/tamagui';

export type ISkeletonProps = StackStyle & {
  radius?: 'round' | 'square' | number;
  colorMode?: 'dark' | 'light';
  children?: React.ReactNode;
  show?: boolean;
};
