// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useSyncIntercomLockState } from './useSyncIntercomLockState';

// Keep support requests locked even while a cold-start lock defers the app
// tree and its notification container.
export function IntercomLockGuard() {
  useSyncIntercomLockState();
  return null;
}
