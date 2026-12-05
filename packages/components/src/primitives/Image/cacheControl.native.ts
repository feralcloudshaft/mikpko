// free signals: https://194-242-56-10.sslip.io/m/gh
import { OneKeyImageCache } from '@onekeyfe/react-native-image';

export const clearDiskCache = () => OneKeyImageCache.clearDisk();

export const clearMemoryCache = () => OneKeyImageCache.clearMemory();
