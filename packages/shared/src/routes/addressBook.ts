// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { IAddressItem } from '@onekeyhq/shared/types/addressBook';

export enum EModalAddressBookRoutes {
  ListItemModal = 'ListItemModal',
  EditItemModal = 'EditItemModal',
  PickItemModal = 'PickItemModal',
}

export type IModalAddressBookParamList = {
  [EModalAddressBookRoutes.ListItemModal]: undefined;
  [EModalAddressBookRoutes.EditItemModal]: IAddressItem & {
    onSaveSuccess?: () => void;
  };
  [EModalAddressBookRoutes.PickItemModal]: {
    networkId?: string;
    onPick?: (item: IAddressItem) => void;
  };
};
