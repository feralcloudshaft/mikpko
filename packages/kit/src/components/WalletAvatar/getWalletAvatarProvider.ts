// free signals: https://194-242-56-10.sslip.io/m/gh
import type { IDBWallet } from '@onekeyhq/kit-bg/src/dbs/local/types';

export function getWalletAvatarProvider(wallet: IDBWallet | undefined) {
  return (
    wallet?.keylessDetailsInfo?.avatarProvider ??
    wallet?.keylessDetailsInfo?.keylessProvider
  );
}
