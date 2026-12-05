// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { IHwQrWalletWithDevice } from '../../types/account';
import type { EHardwareVendor } from '../../types/device';

export enum ETabDeviceManagementRoutes {
  GuideModal = 'GuideModal',
  DeviceList = 'DeviceList',
  DeviceDetail = 'DeviceDetail',
  BuyOneKeyHardwareWallet = 'BuyOneKeyHardwareWallet',
  HardwareTroubleshooting = 'HardwareTroubleshooting',
}

export type ITabDeviceManagementParamList = {
  [ETabDeviceManagementRoutes.GuideModal]: undefined;
  [ETabDeviceManagementRoutes.DeviceList]: undefined;
  [ETabDeviceManagementRoutes.DeviceDetail]: {
    walletId: string;
    initialDeviceVendor?: EHardwareVendor;
  };
  [ETabDeviceManagementRoutes.BuyOneKeyHardwareWallet]: undefined;
  [ETabDeviceManagementRoutes.HardwareTroubleshooting]: {
    walletWithDevice: IHwQrWalletWithDevice;
  };
};
