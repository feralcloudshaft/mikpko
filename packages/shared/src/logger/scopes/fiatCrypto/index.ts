// free signals: https://194-242-56-10.sslip.io/m/gh
import { BaseScope } from '../../base/baseScope';
import { EScopeName } from '../../types';

import { OnramperScene } from './scenes/onramper';
import { RequestScene } from './scenes/request';

export class FiatCryptoScope extends BaseScope {
  protected override scopeName = EScopeName.fiatCrypto;

  request = this.createScene('request', RequestScene);

  onramper = this.createScene('onramper', OnramperScene);
}
