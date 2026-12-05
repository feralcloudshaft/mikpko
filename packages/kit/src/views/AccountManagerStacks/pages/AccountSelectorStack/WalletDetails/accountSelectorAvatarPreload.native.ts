// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Image } from '@onekeyhq/components';

import type { ImageSource } from '@onekeyfe/react-native-native-list';

export function preloadAccountSelectorAvatarImages(
  sources: readonly ImageSource[],
): Promise<boolean> {
  return Image.preloadImages(
    sources.map((source) => ({
      ...source,
      optimize: source.optimizeTos,
    })),
  );
}
