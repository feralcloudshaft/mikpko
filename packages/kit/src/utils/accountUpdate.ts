// free signals: https://194-242-56-10.sslip.io/m/gh
export function shouldInvalidateAccountScopedData(payload: unknown): boolean {
  if (!payload || typeof payload !== 'object') {
    return true;
  }
  return (
    (payload as { isAccountDataChanged?: boolean }).isAccountDataChanged !==
    false
  );
}
