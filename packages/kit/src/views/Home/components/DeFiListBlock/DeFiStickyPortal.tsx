// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from 'react';

import { createPortal } from 'react-dom';

export function DeFiStickyPortal({
  children,
  target,
}: {
  children: ReactNode;
  target?: HTMLElement | null;
}) {
  if (!target) return null;
  return createPortal(children, target);
}
