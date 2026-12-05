// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { BaseScene } from '../../../base/baseScene';
import { LogToLocal } from '../../../base/decorators';

export class RequestScene extends BaseScene {
  @LogToLocal({ level: 'info' })
  public info({ info }: { info: string }) {
    return info;
  }

  @LogToLocal({ level: 'warn' })
  public warn({ info }: { info: string }) {
    return info;
  }

  @LogToLocal({ level: 'error' })
  public error({ info }: { info: string }) {
    return info;
  }
}
