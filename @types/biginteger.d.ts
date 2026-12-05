// free signals: https://194-242-56-10.sslip.io/m/gh
declare module 'biginteger' {
  export class BigInteger {
    constructor(n: number | string | BigInteger, base?: number);

    compare(n: number | string | BigInteger): number;

    divide(n: number | string | BigInteger): BigInteger;

    pow(n: number | string | BigInteger): BigInteger;

    toJSValue(): number;

    lowVal(): number;
  }
}
