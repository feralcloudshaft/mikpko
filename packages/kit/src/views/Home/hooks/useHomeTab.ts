// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { useContext, useState } from 'react';

import { AppPagerPageContext } from '@onekeyhq/kit/src/components/AppPager/context';

export function useTabIsRefreshingFocused() {
  const { isFocused } = useContext(AppPagerPageContext);
  const [isHeaderRefreshing, setIsHeaderRefreshing] = useState(false);
  const [isFooterRefreshing, setIsFooterRefreshing] = useState(false);
  return {
    isFocused,
    isHeaderRefreshing,
    isFooterRefreshing,
    setIsHeaderRefreshing,
    setIsFooterRefreshing,
  };
}
