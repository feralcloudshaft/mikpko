// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { BaseScene } from '../../../base/baseScene';
import { LogToLocal } from '../../../base/decorators';

export class MarketWidgetScene extends BaseScene {
  @LogToLocal()
  public event(
    event: string,
    details: Record<string, string | number | boolean | undefined>,
  ) {
    return { event, ...details };
  }
}
