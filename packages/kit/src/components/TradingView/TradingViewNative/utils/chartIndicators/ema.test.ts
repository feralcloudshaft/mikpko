// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { calculateTradingViewNativeExponentialMovingAverage } from './ema';

describe('TradingViewNative EMA indicator', () => {
  it('seeds an exponential moving average with the first complete average', () => {
    expect(
      calculateTradingViewNativeExponentialMovingAverage([1, 2, 3, 10], 3),
    ).toEqual([null, null, 2, 6]);
  });
});
