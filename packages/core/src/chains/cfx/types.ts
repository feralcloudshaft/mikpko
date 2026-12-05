// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export type IEncodedTxCfx = {
  from: string;
  to: string;
  value: string;
  data: string;
  hash?: string;
  nonce?: number;
  gas?: string;
  gasFee?: string;
  gasPrice?: string;
  gasLimit?: string;
  storageLimit?: string;
  chainId?: number;
  epochHeight?: number;
  contract?: string;
};
