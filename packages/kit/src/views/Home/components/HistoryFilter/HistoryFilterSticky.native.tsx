// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from 'react';

// The filter row is web-only; native has no sticky copy.
export function HistoryFilterStickyPortal(_: {
  target: unknown;
  children: ReactNode;
}) {
  return null;
}

export function usePinnedHistoryFilter(_host: unknown, _enabled: boolean) {
  return {
    inflowRef: (_node: unknown) => undefined,
    pinnedRef: (_node: unknown) => undefined,
    pinned: false,
  };
}
