// free signals: https://194-242-56-10.sslip.io/m/gh
import { createContext } from 'react';

export const TradingViewNativeChartReadyContext = createContext<
  (() => void) | undefined
>(undefined);
