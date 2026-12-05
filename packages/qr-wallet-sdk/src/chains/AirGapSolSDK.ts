// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { KeystoneSolanaSDK } from '@keystonehq/keystone-sdk';

import type { IAirGapSDK } from '../types';

export class AirGapSolSDK extends KeystoneSolanaSDK implements IAirGapSDK {
  normalizeGetMultiAccountsPath(path: string) {
    return path;
  }
}
