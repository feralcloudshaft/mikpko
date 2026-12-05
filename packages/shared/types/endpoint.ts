// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export enum EServiceEndpointEnum {
  Wallet = 'wallet',
  Swap = 'swap',
  Utility = 'utility',
  Lightning = 'lightning',
  Earn = 'earn',
  Notification = 'notification',
  NotificationWebSocket = 'notificationWebSocket',
  Prime = 'prime',
  Rebate = 'rebate',
  Transfer = 'transfer',
}

export type IEndpointEnv = 'test' | 'prod';

export type IServiceEndpoint = {
  [K in EServiceEndpointEnum]: string;
};

export type IEndpointDomainWhiteList = string[];

export type IEndpointInfo = {
  endpoint: string;
  name: EServiceEndpointEnum;
  autoHandleError?: boolean;
};

export type IApiClientResponse<T> = {
  code: number;
  message: string;
  data: T;
};
