// free signals: https://194-242-56-10.sslip.io/m/gh
import { TransactionWrapper } from '../wrapper';

import type { ICosmosProtoMsgsOrWithAminoMsgs } from '../ITxMsgBuilder';
import type { ICosmosTxBuilder } from '../txBuilder';

export class TxAminoBuilder implements ICosmosTxBuilder {
  makeTxWrapper(
    messages: ICosmosProtoMsgsOrWithAminoMsgs,
    params: {
      memo: string;
      gasLimit: string;
      feeAmount: string;
      pubkey: Uint8Array;
      mainCoinDenom: string;
      chainId: string;
      accountNumber: string;
      nonce: string;
    },
  ): TransactionWrapper {
    return TransactionWrapper.fromAminoSignDoc({
      signDoc: {
        chain_id: params.chainId,
        account_number: params.accountNumber,
        sequence: params.nonce,
        fee: {
          amount: [
            {
              amount: params.feeAmount,
              denom: params.mainCoinDenom,
            },
          ],
          gas: params.gasLimit,
        },
        msgs: messages.aminoMsgs,
        memo: params.memo,
      },
      msg: messages,
    });
  }
}
