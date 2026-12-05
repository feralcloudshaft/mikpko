// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { ITravelModeControlStorage } from './types';

const unsupportedStorage: ITravelModeControlStorage = {
  async getItem() {
    return null;
  },
  async removeItem() {},
  async setItem() {},
};

export default unsupportedStorage;
