// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { waitForTravelModeRuntimeLaunchGate } from '@onekeyhq/shared/src/travelMode/runtimeLaunchGate';

export async function initializeBackgroundApiAfterRuntimeLaunchGate(
  getBootstrapService: () => { init(): Promise<void> },
): Promise<void> {
  if (await waitForTravelModeRuntimeLaunchGate()) {
    await getBootstrapService().init();
  }
}
