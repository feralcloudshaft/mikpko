// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function buildAllNetworkId({
  accountId,
  networkId,
  walletId,
}: {
  accountId: string;
  networkId: string;
  walletId: string;
}) {
  return `${accountId}_${networkId}_${walletId}`;
}
