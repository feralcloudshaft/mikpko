// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { BaseScene } from '../../../base/baseScene';
import { LogToLocal, LogToServer } from '../../../base/decorators';

export interface IPopoverParams {
  /**
   * Popover tracking ID or testID for identification
   */
  trackId: string;
}

export class PopoverScene extends BaseScene {
  @LogToServer()
  @LogToLocal()
  public popoverOpen(params: IPopoverParams) {
    return params;
  }

  @LogToServer()
  @LogToLocal()
  public popoverClose(params: IPopoverParams) {
    return params;
  }
}
