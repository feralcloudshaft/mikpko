// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { isSwapUsdStableSymbol } from './swapStableSymbolUtils';

describe('isSwapUsdStableSymbol', () => {
  it.each([
    ['USDC', true],
    ['usdt', true],
    [' DAI ', true],
    ['USDC.e', true],
    ['ETH', false],
    ['WBTC', false],
    ['', false],
    [undefined, false],
  ])('%s is a USD stablecoin symbol: %s', (symbol, expected) => {
    expect(isSwapUsdStableSymbol(symbol)).toBe(expected);
  });
});
