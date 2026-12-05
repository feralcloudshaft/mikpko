// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import coreChainApi from '@onekeyhq/core/src/instance/coreChainApi';

import { KeyringWatchingBase } from '../../base/KeyringWatchingBase';

import type { IDBAccount } from '../../../dbs/local/types';
import type { IPrepareWatchingAccountsParams } from '../../types';

export class KeyringWatching extends KeyringWatchingBase {
  override coreApi = coreChainApi.alph.hd;

  override async prepareAccounts(
    params: IPrepareWatchingAccountsParams,
  ): Promise<IDBAccount[]> {
    return super.basePrepareUtxoWatchingAccounts(params);
  }
}
