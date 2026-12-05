// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export interface IBaseEventPayload {
  status: 'success' | 'failure';
  errorCode?: string;
  errorMessage?: string;
}
