// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { IFloatingChartHost } from '@onekeyhq/shared/src/modules/FloatingChart/types';

/** iOS and Android draw their floating windows themselves. */
export function PerpsFloatingChartWindow(_props: {
  coin: string;
  host: IFloatingChartHost;
}) {
  return null;
}
