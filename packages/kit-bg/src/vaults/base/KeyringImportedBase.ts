// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { EVaultKeyringTypes } from '../types';

import { KeyringSoftwareBase } from './KeyringSoftwareBase';

export abstract class KeyringImportedBase extends KeyringSoftwareBase {
  override keyringType: EVaultKeyringTypes = EVaultKeyringTypes.imported;
}
