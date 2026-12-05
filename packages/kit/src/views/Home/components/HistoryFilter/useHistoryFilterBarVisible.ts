// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { useMedia } from '@onekeyhq/components';
import platformEnv from '@onekeyhq/shared/src/platformEnv';

import { useHistoryFilterConditions } from './HistoryFilterContext';

// The filter row exists only on the home page's wide web layout.
export function useHistoryFilterBarVisible() {
  const { gtMd } = useMedia();
  const filter = useHistoryFilterConditions();
  return !platformEnv.isNative && gtMd && !!filter;
}
