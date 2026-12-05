// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createContext, useContext } from 'react';

export type ISidebarAppearance = {
  showLabels: boolean;
  setShowLabels: (showLabels: boolean) => void;
  // Browser tab column expands on hover; false keeps it collapsed.
  browserTabsExpandOnHover?: boolean;
};

// Provided only where labels can be turned off (desktop); absent means shown.
export const SidebarAppearanceContext = createContext<
  ISidebarAppearance | undefined
>(undefined);

export function useSidebarIconsOnly() {
  return useContext(SidebarAppearanceContext)?.showLabels === false;
}
