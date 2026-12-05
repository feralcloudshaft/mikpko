// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { AsyncStorageStatic } from './appStorageTypes';

export function createPrintMethod({
  storage,
}: {
  storage: AsyncStorageStatic;
}) {
  return async () => {
    const keys = await storage.getAllKeys();
    for (const key of keys) {
      const item = await storage.getItem(key);
      let itemJson = item;
      try {
        itemJson = JSON.parse(item as string);
      } catch (_error) {
        // noop
      } finally {
        // noop
      }
      console.log(key, '\r\n\t\t', itemJson);
    }
  };
}
