// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import platformEnv from '@onekeyhq/shared/src/platformEnv';

import { BrowserLogDatabase } from './BrowserLogDatabase';
import { BrowserLogStore } from './BrowserLogStore';

export default function createLogStore(): BrowserLogStore | undefined {
  if (!platformEnv.isExtensionBackground) return undefined;
  return new BrowserLogStore(new BrowserLogDatabase());
}
