// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { ISwapTabPrefill } from '../../types/swap/types';

export enum ETabSwapRoutes {
  TabSwap = 'TabSwap',
}

export type ITabSwapParamList = {
  [ETabSwapRoutes.TabSwap]:
    | {
        tab?: string;
        swapPrefill?: ISwapTabPrefill;
        swapTabNavigationId?: string;
      }
    | undefined;
};
