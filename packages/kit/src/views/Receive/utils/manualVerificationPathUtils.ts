// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function getManualAddressVerificationPath({
  receiveAddressPath,
  accountPath,
  isBtcNetwork,
}: {
  receiveAddressPath?: string;
  accountPath?: string;
  isBtcNetwork: boolean;
}): string | undefined {
  // BTC account paths identify an xpub, not the displayed receiving address.
  return receiveAddressPath || (isBtcNetwork ? undefined : accountPath);
}
