// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export type IDownloadAsFileType = (params: {
  content: string;
  filename: string;
}) => Promise<void>;
