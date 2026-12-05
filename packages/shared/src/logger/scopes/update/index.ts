// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { BaseScope } from '../../base/baseScope';
import { EScopeName } from '../../types';

import { AppScene } from './scenes/app';
import { FirmwareScene } from './scenes/firmware';

export class UpdateScope extends BaseScope {
  protected override scopeName = EScopeName.update;

  app = this.createScene('app', AppScene);

  firmware = this.createScene('firmware', FirmwareScene);
}
