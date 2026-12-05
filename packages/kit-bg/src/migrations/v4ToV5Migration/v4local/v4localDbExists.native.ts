// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import Realm from 'realm';

import { V4_REALM_DB_NAME } from './v4localDBConsts';

export default async function v4localDbExists(): Promise<boolean> {
  try {
    return Realm.exists(V4_REALM_DB_NAME);
  } catch (_error) {
    return false;
  }
}
