// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { BaseScene } from '../../../base/baseScene';
import { LogToLocal, LogToServer } from '../../../base/decorators';

export interface IButtonClickParams {
  /**
   * Button tracking ID or testID for identification
   */
  trackId?: string;
}

export class ButtonScene extends BaseScene {
  @LogToServer()
  @LogToLocal()
  public click(params: IButtonClickParams) {
    return {
      type: 'click',
      ...params,
    };
  }

  @LogToServer()
  @LogToLocal()
  public longPress(params: IButtonClickParams) {
    return {
      type: 'longPress',
      ...params,
    };
  }
}
