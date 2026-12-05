// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export type ICurrencyType = 'crypto' | 'fiat' | 'popular';

export type ICurrencyItem = {
  id: string;
  unit: string;
  name: string;
  type: ICurrencyType[];
  value: string;
};
