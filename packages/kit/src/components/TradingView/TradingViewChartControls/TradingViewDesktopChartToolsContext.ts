// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createContext } from 'react';
import type { ReactNode } from 'react';

// Tools a host page adds to the desktop row's chart tools, after the
// indicators.
export const TradingViewDesktopChartToolsContext =
  createContext<ReactNode>(null);
