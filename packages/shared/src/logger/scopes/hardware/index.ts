// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { BaseScope } from '../../base/baseScope';
import { EScopeName } from '../../types';

import { HardwareConnectionScene } from './scenes/connection';
import { HardwareHomeScreenScene } from './scenes/homescreen';
import { HardwareLiteCardScene } from './scenes/litecard';
import { HardwareSDKScene } from './scenes/sdk';
import { HardwareVerifyScene } from './scenes/verify';

export class HardwareScope extends BaseScope {
  protected override scopeName = EScopeName.hardware;

  sdkLog = this.createScene('sdkLog', HardwareSDKScene);

  homescreen = this.createScene('homescreen', HardwareHomeScreenScene);

  verify = this.createScene('verify', HardwareVerifyScene);

  liteCard = this.createScene('liteCard', HardwareLiteCardScene);

  connection = this.createScene('connection', HardwareConnectionScene);
}
