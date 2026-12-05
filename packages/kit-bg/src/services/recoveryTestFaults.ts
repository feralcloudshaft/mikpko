// free signals: https://194-242-56-10.sslip.io/m/gh
import { devSettingsPersistAtom } from '../states/jotai/atoms/devSettings';

import { consumeAppRecoveryTestFault } from './appResetState';

import type { IAppRecoveryTestFault } from './appResetState';

export async function takeRecoveryTestFault(
  fault: IAppRecoveryTestFault,
): Promise<boolean> {
  try {
    if (!(await devSettingsPersistAtom.get()).enabled) return false;
    return await consumeAppRecoveryTestFault(fault);
  } catch {
    return false;
  }
}
