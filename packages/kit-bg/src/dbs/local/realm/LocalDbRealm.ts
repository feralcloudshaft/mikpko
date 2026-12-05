// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { LocalDbRealmBase } from './LocalDbRealmBase';

export class LocalDbRealm extends LocalDbRealmBase {
  reset(): Promise<void> {
    this.clearStoreCachedData();
    return this.deleteDb();
  }
}
