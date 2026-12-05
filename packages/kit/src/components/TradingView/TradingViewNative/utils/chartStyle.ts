// free signals: https://194-242-56-10.sslip.io/m/gh
import type { IMarketTokenKLineDataPoint } from '@onekeyhq/shared/types/marketV2';

export function isTradingViewNativePriceUp(
  point: Pick<IMarketTokenKLineDataPoint, 'c' | 'o'>,
) {
  'worklet';

  return point.c >= point.o;
}
