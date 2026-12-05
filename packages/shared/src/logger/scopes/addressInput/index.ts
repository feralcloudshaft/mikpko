// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { BaseScope } from '../../base/baseScope';
import { EScopeName } from '../../types';

import { ValidationScene } from './scenes/validation';

export class AddressInputScope extends BaseScope {
  protected override scopeName = EScopeName.addressInput;

  validation = this.createScene('validation', ValidationScene);
}
