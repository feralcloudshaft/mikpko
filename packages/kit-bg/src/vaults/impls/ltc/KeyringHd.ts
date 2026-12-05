// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import coreChainApi from '@onekeyhq/core/src/instance/coreChainApi';

import { KeyringHd as KeyringHdBtc } from '../btc/KeyringHd';

export class KeyringHd extends KeyringHdBtc {
  override coreApi = coreChainApi.ltc.hd;
}
