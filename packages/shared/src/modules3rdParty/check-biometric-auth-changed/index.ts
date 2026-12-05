// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ICheckBiometricAuthChanged } from './type';

export const checkBiometricAuthChanged: ICheckBiometricAuthChanged = () =>
  Promise.resolve(false);

export * from './type';
