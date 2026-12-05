// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { IOneKeyDeviceType } from '@onekeyhq/shared/types/device';

export type IHardwareHomeScreenResponse = {
  id: string;
  wallpaperType: 'default' | 'cobranding';
  resType: 'system' | 'prebuilt' | 'custom';
  url: string;
  screenHex?: string;
  nameHex?: string;
  deviceTypes: IOneKeyDeviceType[];
};
