// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useCallback } from 'react';

import useAppNavigation from '@onekeyhq/kit/src/hooks/useAppNavigation';
import {
  EModalReferFriendsRoutes,
  EModalRoutes,
} from '@onekeyhq/shared/src/routes';
import type { IModalReferFriendsParamList } from '@onekeyhq/shared/src/routes';

type IRewardHistoryParams =
  IModalReferFriendsParamList[EModalReferFriendsRoutes.RewardDistributionHistory];

export function useNavigateToRewardHistory() {
  const navigation = useAppNavigation();

  return useCallback(
    (params?: IRewardHistoryParams) => {
      // Native or medium+ screens: use Modal navigation
      navigation.pushModal(EModalRoutes.ReferFriendsModal, {
        screen: EModalReferFriendsRoutes.RewardDistributionHistory,
        params,
      });
    },
    [navigation],
  );
}
