// free signals: https://194-242-56-10.sslip.io/m/gh
import utils from './utils';

export async function prepareLoggerExport(): Promise<void> {
  await utils.flushPendingRepeat();
}
