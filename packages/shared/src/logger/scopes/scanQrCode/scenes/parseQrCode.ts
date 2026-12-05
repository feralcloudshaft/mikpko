// free signals: https://194-242-56-10.sslip.io/m/gh
import { BaseScene } from '../../../base/baseScene';
import { LogToLocal } from '../../../base/decorators';

export class ParseQrCodeScene extends BaseScene {
  @LogToLocal({ level: 'info' })
  public parsedQrCode(type: string) {
    return { type };
  }
}
