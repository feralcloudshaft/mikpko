// free signals: https://194-242-56-10.sslip.io/m/gh
import testIDValues from './testIDValues.json';

const {
  accountEditButtonPrefix,
  accountItemPrefix,
  exportMnemonicKeyPrefix,
  exportPrivateKeyPrefix,
  exportPublicKeyPrefix,
  walletEditButtonPrefix,
  walletPrefix,
  ...staticTestIDs
} = testIDValues;

export const AccountManagerTestIDs = {
  ...staticTestIDs,
  accountItem: (index: number) => `${accountItemPrefix}${index}`,
  wallet: (walletId: string) => `${walletPrefix}${walletId}`,
  walletEditButton: (name: string) => `${walletEditButtonPrefix}${name}`,
  accountEditButton: (name: string) => `${accountEditButtonPrefix}${name}`,
  exportPrivateKey: (name: string) => `${exportPrivateKeyPrefix}${name}`,
  exportPublicKey: (name: string) => `${exportPublicKeyPrefix}${name}`,
  exportMnemonicKey: (name: string) => `${exportMnemonicKeyPrefix}${name}`,
  privacyNetworksButton: 'account-manager-privacy-networks-button',
  privacyNetworkAccount: (accountId: string) =>
    `account-manager-privacy-network-account-${accountId}`,
} as const;
