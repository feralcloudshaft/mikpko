// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// cspell:words Ondo

import { isOndoUSMarketStock } from '@onekeyhq/shared/src/utils/tradingHoursUtils';

export function isOndoStockSource(source?: string | null) {
  return isOndoUSMarketStock(source);
}
