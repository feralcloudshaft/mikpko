// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ICheckBiometricAuthChanged } from './type';

export const checkBiometricAuthChanged: ICheckBiometricAuthChanged = async () =>
  Promise.resolve(await desktopApiProxy.security.checkBiometricAuthChanged());

export * from './type';
