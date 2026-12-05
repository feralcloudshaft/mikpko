// free signals: https://194-242-56-10.sslip.io/m/gh
import type { IFloatingChartModule, IFloatingChartState } from './types';

// For the platforms without a floating chart.

const CLOSED_STATE: IFloatingChartState = { isOpen: false };

const floatingChart: IFloatingChartModule = {
  isSupported: () => false,
  hasPermission: async () => false,
  requestPermission: async () => false,
  open: async () => undefined,
  update: async () => undefined,
  close: async () => undefined,
  getState: () => CLOSED_STATE,
  subscribe: () => () => undefined,
  onRestore: () => () => undefined,
};

export default floatingChart;
