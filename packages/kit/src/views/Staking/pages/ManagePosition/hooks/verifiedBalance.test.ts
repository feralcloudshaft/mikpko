// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { isVerifiedEarnBalance } from './verifiedBalance';

it.each([
  ['0', true],
  ['0.000001', true],
  ['', false],
  ['  ', false],
  ['NaN', false],
  ['Infinity', false],
  ['-1', false],
  [undefined, false],
  [null, false],
  [0, false],
])('recognizes whether balance %s is usable', (balance, expected) => {
  expect(isVerifiedEarnBalance(balance)).toBe(expected);
});
