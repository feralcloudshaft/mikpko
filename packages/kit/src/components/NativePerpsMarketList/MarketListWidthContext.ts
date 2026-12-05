// free signals: https://194-242-56-10.sslip.io/m/gh
import { createContext } from 'react';

// The width a market list ends up with, for a parent that animates it. The list
// then picks its columns once instead of on the way, and is not rendered for
// every width in between.
export const MarketListWidthContext = createContext<number | undefined>(
  undefined,
);
