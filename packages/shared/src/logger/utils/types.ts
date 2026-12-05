// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export type IUtilsType = {
  consoleFunc: (msg: string) => void;
  getLogFilePath: (filename: string) => Promise<string>;
  removeLogFilePath: (filePath: string) => Promise<void>;
  cleanupLogArchives: (createdBefore: number) => Promise<void>;
  getDeviceInfo: () => string;
  /** Flush any pending dedup repeat summary before log export. */
  flushPendingRepeat: () => void | Promise<void>;
};
