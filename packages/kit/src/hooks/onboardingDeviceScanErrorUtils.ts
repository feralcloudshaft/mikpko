// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { BluetoothUnavailableWhileUsbConnectedError } from '@onekeyhq/shared/src/errors';

export function shouldContinueOnboardingDeviceScan(error: Error) {
  return error instanceof BluetoothUnavailableWhileUsbConnectedError;
}
