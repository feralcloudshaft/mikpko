// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export { prepareNativeListSnapshot as prepareHomeNativeListSnapshot } from '@onekeyhq/kit/src/utils/nativeListSnapshot';

export function historySectionKey(firstTransactionId: string): string {
  // Frozen order can split one date into separate groups; the first row keeps
  // each header stable and unique even when its displayed date changes.
  return `section:${firstTransactionId}`;
}
