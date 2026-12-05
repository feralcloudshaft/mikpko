// free signals: https://194-242-56-10.sslip.io/m/gh
import networkUtils from '@onekeyhq/shared/src/utils/networkUtils';

export function normalizeTaskAccountAddress(
  networkId: string,
  address?: string,
) {
  return address && networkUtils.isEvmNetwork({ networkId })
    ? address.toLowerCase()
    : address;
}
