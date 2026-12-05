// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export interface IWebViewPackageInfo {
  packageName: string;
  versionName: string;
  versionCode: number;
}

export interface IGooglePlayServicesStatus {
  status: number;
  isAvailable: boolean;
}

export interface IWebViewChecker {
  getCurrentWebViewPackageInfo: () => Promise<IWebViewPackageInfo | undefined>;
  isGooglePlayServicesAvailable: () => Promise<IGooglePlayServicesStatus>;
}
