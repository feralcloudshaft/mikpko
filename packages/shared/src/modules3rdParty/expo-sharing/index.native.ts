// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { isAvailableAsync, shareAsync } from 'expo-sharing';

import type { SharingOptions } from 'expo-sharing';

const mock = {
  shareAsync: async (url: string, options: SharingOptions = {}) =>
    shareAsync(url, options),
  isAvailableAsync: async () => isAvailableAsync(),
};

// only native modules available, please check index.native.ts
export default mock;
