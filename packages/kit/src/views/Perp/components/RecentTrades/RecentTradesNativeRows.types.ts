// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from 'react';

import type { IRecentTrade } from '@onekeyhq/shared/types/hyperliquid/sdk';

export type IRecentTradesNativeRowsProps = {
  trades: IRecentTrade[];
  priceDecimals: number;
  szDecimals?: number;
  scrollEnabled?: boolean;
  listHeader?: ReactNode;
  listEmpty?: ReactNode;
  testID?: string;
};
