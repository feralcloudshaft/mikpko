// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createContext, useCallback, useContext } from 'react';

export const TradingTabPressGuard = createContext<(() => boolean) | null>(null);

// A native pager can deliver the row's release even after starting a drag.
// Check at dispatch time, including for rows kept alive by virtualized lists.
export function useTradingTabPress<T extends unknown[]>(
  onPress: (...args: T) => void,
) {
  const shouldSuppress = useContext(TradingTabPressGuard);
  return useCallback(
    (...args: T) => {
      if (!shouldSuppress?.()) onPress(...args);
    },
    [onPress, shouldSuppress],
  );
}
