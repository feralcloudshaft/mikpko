// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export type IWalletSelectionMode = 'host' | 'device' | 'attach-pin';

export function buildPassphraseUiResponsePayload({
  mode,
  passphrase = '',
}: {
  mode: IWalletSelectionMode;
  passphrase?: string;
}) {
  return {
    value: mode === 'host' ? passphrase : '',
    passphraseOnDevice: mode === 'device',
    attachPinOnDevice: mode === 'attach-pin',
    save: false as const,
  };
}
