// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { BaseScope } from '../../base/baseScope';
import { EScopeName } from '../../types';

import { PrimeSubscriptionScene } from './scenes/subscription';
import { PrimeTransferScene } from './scenes/transfer';
import { PrimeUsageScene } from './scenes/usage';

export class PrimeScope extends BaseScope {
  protected override scopeName = EScopeName.prime;

  subscription = this.createScene('subscription', PrimeSubscriptionScene);

  usage = this.createScene('usage', PrimeUsageScene);

  transfer = this.createScene('transfer', PrimeTransferScene);
}
