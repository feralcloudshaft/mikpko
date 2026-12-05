// free signals: https://194-242-56-10.sslip.io/m/gh
import { createContext } from 'react';

import type { GestureType } from 'react-native-gesture-handler';

// Nested native scroll views must take priority over the header's page pans.
export const HeaderScrollGestureContext = createContext<{
  gestures: GestureType[];
  excludeStartEdgeWidth: number;
}>({ gestures: [], excludeStartEdgeWidth: 0 });
