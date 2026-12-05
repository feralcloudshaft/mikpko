// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export function normalizeTradingViewNativeIndicatorPeriod(period: number) {
  return Number.isFinite(period) ? Math.max(Math.floor(period), 1) : 1;
}
