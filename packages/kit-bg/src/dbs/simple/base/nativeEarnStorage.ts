// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ISimpleDbStorage } from './SimpleDbEntityBase';

export function getNativeEarnStorage(): ISimpleDbStorage | undefined {
  return undefined;
}

export async function resetNativeEarnStorageForAppReset() {}
