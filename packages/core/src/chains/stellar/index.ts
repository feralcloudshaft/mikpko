// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { IMPL_STELLAR } from '@onekeyhq/shared/src/engine/engineConsts';

import { CoreChainScopeBase } from '../../base/CoreChainScopeBase';

import type CoreChainHd from './CoreChainHd';
import type CoreChainImported from './CoreChainImported';

export default class extends CoreChainScopeBase {
  override impl = IMPL_STELLAR;

  override hd: CoreChainHd = this._createApiProxy('hd') as CoreChainHd;

  protected override _hd = async () => (await import('./CoreChainHd')).default;

  override imported: CoreChainImported = this._createApiProxy(
    'imported',
  ) as CoreChainImported;

  protected override _imported = async () =>
    (await import('./CoreChainImported')).default;
}
