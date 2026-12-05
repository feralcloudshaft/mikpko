// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { devOnlyData } from '@onekeyhq/shared/src/utils/devModeUtils';

import { BaseScene } from '../../../base/baseScene';
import { LogToLocal } from '../../../base/decorators';

export class MathScene extends BaseScene {
  @LogToLocal({ level: 'info' })
  public sum(a: number, b: number) {
    return a + b;
  }

  @LogToLocal({ level: 'info' })
  public obj(a: number, b: number) {
    return { a, b };
  }

  @LogToLocal({ level: 'info' })
  public arr(a: number, b: number) {
    return [a, b];
  }

  @LogToLocal({ level: 'info' })
  public logSensitiveMessage(a: number, b: number) {
    return [a, b, devOnlyData('this is a sensitive message')];
  }
}
