// free signals: https://194-242-56-10.sslip.io/m/gh
import { useCallback } from 'react';

import { EChainSelectorPages, EModalRoutes } from '@onekeyhq/shared/src/routes';
import type { IChainSelectorParams } from '@onekeyhq/shared/src/routes/chainSelector';

import useAppNavigation from '../../../hooks/useAppNavigation';

export default function useConfigurableChainSelector() {
  const navigation = useAppNavigation();
  return useCallback(
    (params?: IChainSelectorParams) =>
      navigation.pushModal(EModalRoutes.ChainSelectorModal, {
        screen: EChainSelectorPages.ChainSelector,
        params,
      }),
    [navigation],
  );
}
