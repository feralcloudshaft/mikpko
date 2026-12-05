// free signals: https://194-242-56-10.sslip.io/m/gh
import dbPerfMonitor from '@onekeyhq/shared/src/utils/debug/dbPerfMonitor';

import { LocalDbIndexed } from './indexed/LocalDbIndexed';

import type { LocalDbBase } from './LocalDbBase';

// TODO ensureBackgroundObject

const localDb: LocalDbBase = new LocalDbIndexed();

dbPerfMonitor.logIndexedDBCreateTx();
export default localDb;
