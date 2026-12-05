// free signals: https://194-242-56-10.sslip.io/m/gh
import type { Types } from 'tronweb';

export type IEncodedTxTron = Types.Transaction;

export type IDecodedTxExtraTron = {
  energyUsage?: number;
  energyFee?: number;
  energyUsageTotal?: number;
  netUsage?: number;
  // A TRX transfer to an address the chain has never seen: its network fee pays to activate the address.
  isRecipientInactive?: boolean;
};
