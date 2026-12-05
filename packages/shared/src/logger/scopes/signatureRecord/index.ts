// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { BaseScope } from '../../base/baseScope';
import { EScopeName } from '../../types';

import { NormalScene } from './scenes/normal';

export class SignatureRecordScope extends BaseScope {
  protected override scopeName = EScopeName.signatureRecord;

  normal = this.createScene('normal', NormalScene);
}
