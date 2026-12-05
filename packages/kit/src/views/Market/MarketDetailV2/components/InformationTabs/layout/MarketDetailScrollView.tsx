// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { PropsWithChildren } from 'react';

import { AppPagerContent } from '@onekeyhq/kit/src/components/AppPager/AppPagerContent';

export function MarketDetailScrollView({
  children,
}: PropsWithChildren<{ scrollEnabled?: boolean }>) {
  // AppPager owns vertical scrolling on Web; this registers the page content.
  return <AppPagerContent>{children}</AppPagerContent>;
}
