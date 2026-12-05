// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { collapseNicknameMask } from './inviterNickname';

describe('collapseNicknameMask', () => {
  it.each([
    ['O***************户', 'O***户'],
    ['Y**i', 'Y**i'],
    ['A***B', 'A***B'],
    ['A****B', 'A***B'],
    ['ab********cd****ef', 'ab***cd***ef'],
    ['Alice', 'Alice'],
    ['****', '***'],
    ['', ''],
  ])('%s -> %s', (input, expected) => {
    expect(collapseNicknameMask(input)).toBe(expected);
  });
});
