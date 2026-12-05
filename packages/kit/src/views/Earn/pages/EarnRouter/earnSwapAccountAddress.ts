// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import backgroundApiProxy from '@onekeyhq/kit/src/background/instance/backgroundApiProxy';

import type { IPickedPayOwner } from './EarnRouterPayWith';

export async function readEarnSwapAccountAddress({
  accountId,
  networkId,
  requiresExternalOwner,
  owner,
}: {
  accountId: string;
  networkId: string;
  requiresExternalOwner?: boolean;
  owner?: IPickedPayOwner;
}) {
  if (
    requiresExternalOwner &&
    (!owner?.isCurrent() ||
      !(await owner.verifyCurrent()) ||
      !owner.isCurrent())
  ) {
    return undefined;
  }
  const address =
    await backgroundApiProxy.serviceAccount.getAccountAddressForApi({
      accountId,
      networkId,
    });
  if (
    requiresExternalOwner &&
    (!owner?.isCurrent() ||
      !(await owner.verifyCurrent()) ||
      !owner.isCurrent())
  ) {
    return undefined;
  }
  return address;
}
