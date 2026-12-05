// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { ISwapTokenBase } from '@onekeyhq/shared/types/swap/types';

export type IToken = ISwapTokenBase & {
  speedSwapDefaultAmount: number[];
};
