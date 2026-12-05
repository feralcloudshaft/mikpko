// free signals: https://194-242-56-10.sslip.io/m/gh
import type * as BrowserEffects from './appResetBrowserEffects';

const recordResetStage = () => {};
export const createAppResetSummary: typeof BrowserEffects.createAppResetSummary =
  () => ({
    beginAppResetSummary: () => recordResetStage,
    getAppResetSummaryRecorder: () => recordResetStage,
    getAppResetSummaryLog: () => Promise.resolve(''),
    saveAppResetSummary: () => Promise.resolve(),
  });

export const listenForAppReset: typeof BrowserEffects.listenForAppReset =
  () => {};
export const broadcastAppReset: typeof BrowserEffects.broadcastAppReset =
  () => {};
