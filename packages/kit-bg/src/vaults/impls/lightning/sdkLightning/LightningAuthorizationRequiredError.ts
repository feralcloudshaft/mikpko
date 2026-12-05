// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { OneKeyLocalError } from '@onekeyhq/shared/src/errors';

export class LightningAuthorizationRequiredError extends OneKeyLocalError {
  constructor() {
    super('Lightning authorization is required.');
  }
}
