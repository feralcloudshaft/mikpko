// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export type INameResolver = {
  subtype: string;
  value: string;
  label?: string;
};

export type IResolveNameParams = {
  name: string;
  networkId: string;
};

export type IResolveNameResp = {
  names: INameResolver[];
  showSymbol: string;
};
