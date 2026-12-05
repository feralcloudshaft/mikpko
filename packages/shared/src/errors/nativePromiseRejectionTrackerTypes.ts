// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export interface INativePromiseRejectionTracker {
  getUnhandledPromiseRejectionTracker: () =>
    | ((id: string, error: Error) => void)
    | undefined;
  setErrorTracker: (tracker: (error: Error) => void) => void;
}
