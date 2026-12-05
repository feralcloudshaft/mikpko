// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { ITradingViewMobileControlsAppearance } from './types';

export interface ITradingViewNativeFullscreenButtonProps {
  appearance?: ITradingViewMobileControlsAppearance['fullscreenButton'];
  chartHeight: number;
  isFullscreen: boolean;
  onPress: () => void;
  timeAxisHeight: number;
  visibleSubIndicatorCount: number;
}
