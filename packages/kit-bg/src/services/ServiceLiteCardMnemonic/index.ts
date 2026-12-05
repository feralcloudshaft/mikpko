// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import {
  backgroundClass,
  backgroundMethod,
} from '@onekeyhq/shared/src/background/backgroundDecorators';

import ServiceBase from '../ServiceBase';

import { decodeMnemonic, encodeMnemonic } from './utils/liteCardMnemonic';

@backgroundClass()
class ServiceLiteCardMnemonic extends ServiceBase {
  constructor({ backgroundApi }: { backgroundApi: any }) {
    super({ backgroundApi });
  }

  @backgroundMethod()
  async encodeMnemonic(mnemonic: string): Promise<string> {
    return encodeMnemonic(mnemonic);
  }

  @backgroundMethod()
  async decodeMnemonic(payload: string) {
    return decodeMnemonic(payload);
  }
}

export default ServiceLiteCardMnemonic;
