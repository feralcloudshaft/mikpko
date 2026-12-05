// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import coreChainApi from '@onekeyhq/core/src/instance/coreChainApi';

import { KeyringImported as KeyringImportedBtc } from '../btc/KeyringImported';

export class KeyringImported extends KeyringImportedBtc {
  override coreApi = coreChainApi.doge.imported;
}
