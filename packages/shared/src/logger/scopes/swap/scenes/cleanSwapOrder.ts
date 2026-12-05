// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { ESwapCleanHistorySource } from '@onekeyhq/shared/types/swap/types';

import { BaseScene } from '../../../base/baseScene';
import { LogToLocal, LogToServer } from '../../../base/decorators';

export class CleanSwapOrderScene extends BaseScene {
  @LogToServer({ level: 'info' })
  @LogToLocal({ level: 'info' })
  public cleanSwapOrder({ cleanFrom }: { cleanFrom: ESwapCleanHistorySource }) {
    return {
      cleanFrom,
    };
  }
}
