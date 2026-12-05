// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useCallback } from 'react';

import { defaultLogger } from '@onekeyhq/shared/src/logger/logger';

export function useNetworkLoadingAnalytics() {
  const trackNetworkLoading = useCallback(
    (network: string, tokenLoading: number) => {
      defaultLogger.dex.list.dexNetworkLoading({
        network,
        tokenLoading,
      });
    },
    [],
  );

  return {
    trackNetworkLoading,
  };
}
