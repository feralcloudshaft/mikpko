// free signals: https://194-242-56-10.sslip.io/m/gh
import { EarnProtocol } from '../EarnProtocol';

export class LidoEarnProtocol extends EarnProtocol {
  override getWithdrawFeePolicy() {
    return { skipEstimate: true, includeTransactionIdentity: false };
  }
}
