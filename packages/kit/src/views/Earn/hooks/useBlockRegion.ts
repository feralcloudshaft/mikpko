// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import backgroundApiProxy from '@onekeyhq/kit/src/background/instance/backgroundApiProxy';

import { usePromiseResult } from '../../../hooks/usePromiseResult';

export const useBlockRegion = () => {
  const {
    isLoading: isFetchingBlockResult,
    run: refreshBlockResult,
    result: blockResult,
  } = usePromiseResult(
    async () => {
      const blockData =
        await backgroundApiProxy.serviceStaking.getBlockRegion();
      return { blockData };
    },
    [],
    {
      watchLoading: true,
      revalidateOnFocus: true,
    },
  );

  return { isFetchingBlockResult, refreshBlockResult, blockResult };
};
