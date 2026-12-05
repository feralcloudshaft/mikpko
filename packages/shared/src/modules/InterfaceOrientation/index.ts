// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { IInterfaceOrientation } from './types';

export type { IInterfaceOrientation } from './types';

// Only iOS reports the window scene's orientation.
export function useInterfaceOrientation(): IInterfaceOrientation {
  return 'unknown';
}
