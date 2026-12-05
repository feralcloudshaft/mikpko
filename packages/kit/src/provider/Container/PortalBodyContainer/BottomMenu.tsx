// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { YStack, useIsWebHorizontalLayout } from '@onekeyhq/components';

import {
  LazyDesktopDeviceUpdateDot,
  LazyDesktopProfileMenu,
} from '../../../components/ProfileDrawer/LazyDesktopProfileMenu';

export function BottomMenu() {
  const isShowBottomMenu = useIsWebHorizontalLayout();
  return isShowBottomMenu ? (
    <YStack
      px="$3"
      pb="$3"
      pt={0}
      bg="$bgSidebar"
      gap="$2"
      alignItems="center"
      testID="bottom-menu-container"
    >
      <LazyDesktopProfileMenu />
    </YStack>
  ) : null;
}

export function DeviceTabBadge() {
  return <LazyDesktopDeviceUpdateDot />;
}
