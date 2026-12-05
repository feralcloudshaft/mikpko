// free signals: https://194-242-56-10.sslip.io/m/gh
export type IExplorerUrlType =
  | 'address'
  | 'transaction'
  | 'block'
  | 'name'
  | 'token';

export type IBuildExplorerUrlParams = {
  networkId: string;
  param: string;
  type: IExplorerUrlType;
};
