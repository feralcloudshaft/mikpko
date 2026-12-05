// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { RefObject } from 'react';

export interface IPerpOverlayScrollbarProps {
  scrollRef: RefObject<{ getScrollableNode: () => unknown } | null>;
  horizontal?: boolean;
}
