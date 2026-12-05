// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ReactElement } from 'react';

export type IDepthChartGestureProps = {
  children: ReactElement;
  onTouchMove: (x: number) => void;
  onTouchEnd: () => void;
};

export function DepthChartGesture({ children }: IDepthChartGestureProps) {
  return children;
}
