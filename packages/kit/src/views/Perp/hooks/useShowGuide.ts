// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useCallback } from 'react';

import { useMedia } from '@onekeyhq/components';
import useAppNavigation from '@onekeyhq/kit/src/hooks/useAppNavigation';
import { EModalRoutes } from '@onekeyhq/shared/src/routes';
import { EModalPerpRoutes } from '@onekeyhq/shared/src/routes/perp';

export function useShowGuide({
  forceModal = false,
}: {
  forceModal?: boolean;
} = {}) {
  const navigation = useAppNavigation();
  const { gtMd } = useMedia();

  const showGuide = useCallback(() => {
    if (forceModal || !gtMd) {
      navigation.pushModal(EModalRoutes.PerpModal, {
        screen: EModalPerpRoutes.PerpGuidePage,
      });
    }
  }, [forceModal, gtMd, navigation]);

  return { showGuide };
}
