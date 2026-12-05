// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { BaseScope } from '../../base/baseScope';
import { EScopeName } from '../../types';

import { OrderScene } from './scenes/order';
import { PageScene } from './scenes/page';

export class StakingScope extends BaseScope {
  protected override scopeName = EScopeName.staking;

  page = this.createScene('page', PageScene);

  order = this.createScene('order', OrderScene);
}
