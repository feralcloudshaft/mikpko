// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { ITableColumn } from '@onekeyhq/components';

import { usePerpsColumnsMobile } from './usePerpsColumnsMobile';

import type { IMarketPerpsToken } from './useMarketPerpsTokenList';

export function usePerpsColumns(): ITableColumn<IMarketPerpsToken>[] {
  // Native only renders the mobile perps table; keep desktop-only star imports out of Metro.
  return usePerpsColumnsMobile();
}

export { usePerpsColumnsMobile };
