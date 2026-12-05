// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type BN from 'bn.js';

export function getBufferFromBN(
  r: BN,
  endian?: BN.Endianness,
  length?: number,
): Buffer {
  try {
    return r.toBuffer(endian, length);
  } catch (_error) {
    return r.toArrayLike(Buffer, endian, length);
  }
}
