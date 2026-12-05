// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export type IPaymentBolt11Params = {
  invoice: string;
  paymentHash: string;
  amount: string;
  expired: string;
  created: number;
  nonce: number;
  signature: string;
  randomSeed: number;
};

export type ICheckPaymentResponse = {
  success: boolean;
  status: ELnPaymentStatusEnum;
  data?: {
    message: string;
  };
};

export enum ELnPaymentStatusEnum {
  NOT_FOUND_ORDER = 'NOT_FOUND_ORDER',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
  PENDING = 'PENDING',
}

export type IPreCheckBolt11Params = {
  paymentRequest: string;
  amount: string;
  testnet: boolean;
};
