// free signals: https://194-242-56-10.sslip.io/m/gh
import { OneKeyLocalError } from '@onekeyhq/shared/src/errors';

export class PublicAccountSnapshotUnsupportedError extends OneKeyLocalError {
  constructor() {
    super('This account snapshot requires a compatible App version.');
  }
}
