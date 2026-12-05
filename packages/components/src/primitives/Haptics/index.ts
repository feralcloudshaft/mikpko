// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { IHaptics } from './type';

export const Haptics: IHaptics = {
  setEnabled() {},
  impact() {},
  selection() {},
  keyboardTap() {},
  notification() {},
  success() {},
  warning() {},
  error() {},
  android() {},
};

export * from './type';
