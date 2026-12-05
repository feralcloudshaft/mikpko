// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { IDBAccount } from '@onekeyhq/kit-bg/src/dbs/local/types';

import { getExternalAccountIdentity } from '../../hooks/externalWalletOwnerRegistry';

export function getEarnDraftExternalIdentity(
  account: IDBAccount | undefined,
  accountId: string,
) {
  return getExternalAccountIdentity(account, accountId);
}
