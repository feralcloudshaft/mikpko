// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/* cspell:ignore Infini */
export async function closePrimeInfiniPaymentOverlaysAndNavigate({
  closeDialogs,
  closeModals,
  navigate,
}: {
  closeDialogs: () => Promise<void>;
  closeModals: () => Promise<void>;
  navigate: () => void;
}) {
  await closeDialogs();
  await closeModals();
  navigate();
}
