// free signals: https://194-242-56-10.sslip.io/m/gh
import { createContext, useContext } from 'react';

/**
 * Whether My portfolio is drawn in the phone design (P150-P169, P190): the
 * apps and web under 768 px once the portfolio phase is on
 * (useEarnPhonePhase('portfolio')). Off, those widths keep the earlier phone
 * layout; the wide layout (usePortfolioTableLayout) is never it
 */
export const PortfolioPhoneDesignContext = createContext(false);

export function usePortfolioPhoneDesign() {
  return useContext(PortfolioPhoneDesignContext);
}
