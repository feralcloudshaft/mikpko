// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useRoute } from '@react-navigation/core';

import type {
  EAccountManagerStacksRoutes,
  IAccountManagerStacksParamList,
} from '@onekeyhq/shared/src/routes';

import type { RouteProp } from '@react-navigation/core';

export function useAccountSelectorRoute() {
  const route =
    useRoute<
      RouteProp<
        IAccountManagerStacksParamList,
        EAccountManagerStacksRoutes.AccountSelectorStack
      >
    >();
  return route;
}
