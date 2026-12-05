// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import coreChainApi from '@onekeyhq/core/src/instance/coreChainApi';

import { KeyringWatching as KeyringWatchingBtc } from '../btc/KeyringWatching';

export class KeyringWatching extends KeyringWatchingBtc {
  override coreApi = coreChainApi.bch.hd;
}
