// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { getWebEmbedLoggerScopeKeys } from '../logger.web-embed';

import type { ILoggerScopeKey } from '../loggerRegistry';

export function getLoggerDebugCatalogScopeKeys(): ILoggerScopeKey[] {
  return getWebEmbedLoggerScopeKeys();
}
