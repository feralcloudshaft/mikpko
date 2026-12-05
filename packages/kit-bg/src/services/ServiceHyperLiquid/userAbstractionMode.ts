// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export type IConfirmedUserAbstractionMode =
  | 'unifiedAccount'
  | 'portfolioMargin';

export function shouldPreserveConfirmedUserAbstractionMode({
  confirmedMode,
  refreshedMode,
}: {
  confirmedMode?: IConfirmedUserAbstractionMode;
  refreshedMode?: string;
}) {
  return Boolean(confirmedMode && refreshedMode !== confirmedMode);
}
