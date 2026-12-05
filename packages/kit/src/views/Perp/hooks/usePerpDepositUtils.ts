// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function shouldWaitForPerpsDepositQuoteAccount({
  hasValidDepositQuoteInput,
  isDepositQuoteAccountLoading,
}: {
  hasValidDepositQuoteInput: boolean;
  isDepositQuoteAccountLoading: boolean | undefined;
}) {
  return hasValidDepositQuoteInput && isDepositQuoteAccountLoading === true;
}
