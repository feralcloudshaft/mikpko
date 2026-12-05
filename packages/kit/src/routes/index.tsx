// free signals: https://194-242-56-10.sslip.io/m/gh
import type { IRootStackNavigatorConfig } from '@onekeyhq/components/src/layouts/Navigation/Navigator';
import { RootStackNavigator } from '@onekeyhq/components/src/layouts/Navigation/Navigator';
import type { ERootRoutes } from '@onekeyhq/shared/src/routes';

export function RootNavigator({
  config,
}: {
  config: IRootStackNavigatorConfig<ERootRoutes, any>[];
}) {
  return <RootStackNavigator config={config} />;
}
