// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { TypedDataUtils } from 'eth-sig-util';

import type { TypedMessage } from 'eth-sig-util';

export function buildOneKeyEip712Hashes(
  data: unknown,
  useV4: boolean,
): { domainHash: string; messageHash: string } {
  const typedData = TypedDataUtils.sanitizeData(
    data as unknown as TypedMessage<any>,
  );
  const domainHash = TypedDataUtils.hashStruct(
    'EIP712Domain',
    typedData.domain,
    typedData.types,
    useV4,
  ).toString('hex');
  const messageHash = TypedDataUtils.hashStruct(
    typedData.primaryType as string,
    typedData.message,
    typedData.types,
    useV4,
  ).toString('hex');
  return { domainHash, messageHash };
}
