// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { workerApi } from '@onekeyhq/core/src/chains/zcash/sdkZcash/sdk/workerClient';
import type { IZcashSdkApi } from '@onekeyhq/core/src/chains/zcash/sdkZcash/types/sdk';

class WebEmbedApiChainZcash {
  constructor() {
    Object.assign(this, workerApi);
  }
}

export default WebEmbedApiChainZcash as unknown as new () => IZcashSdkApi;
