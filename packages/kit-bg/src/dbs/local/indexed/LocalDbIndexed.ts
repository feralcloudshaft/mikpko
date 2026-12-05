// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
/* eslint-disable @typescript-eslint/no-unused-vars */

import { ELocalDBStoreNames } from '../localDBStoreNames';

import { LocalDbIndexedBase } from './LocalDbIndexedBase';

import type { ILocalDBResetOptions } from '../types';

export class LocalDbIndexed extends LocalDbIndexedBase {
  async reset(options?: ILocalDBResetOptions): Promise<void> {
    this.clearStoreCachedData();
    return this.deleteIndexedDb(options);
  }
}
