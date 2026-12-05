// free signals: https://194-242-56-10.sslip.io/m/gh
export interface IUrlValue {
  url: string;
  hostname: string;
  origin: string;
  pathname: string;
  urlSchema: string;
  urlPathList: string[];
  urlParamList: { [key: string]: string };
}
