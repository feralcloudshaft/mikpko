// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
/** A guard rejected before it or the confirmation pre-actions caused side effects. */
export class SafePreActionsGuardError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SafePreActionsGuardError';
  }
}
