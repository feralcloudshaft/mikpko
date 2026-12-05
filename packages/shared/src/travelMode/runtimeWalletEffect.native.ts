// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { travelModeManager } from '.';

export function runRuntimeWalletEffect<T>(
  operation: () => Promise<T>,
  options?: { allowInTravelMode?: boolean },
): Promise<T> {
  return travelModeManager
    .getRuntimeEnvironmentSync()
    .walletEffects.runOrReject(operation, options);
}
