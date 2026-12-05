// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { IElectronUpdateListeners } from './type';

export const electronUpdateListeners = {
  onProgressUpdate: () => {},
  onDownloaded: () => {},
  onUpdateError: () => {},
} as IElectronUpdateListeners;
