// free signals: https://194-242-56-10.sslip.io/m/gh
import { createContext } from 'react';

import type { IEditableChainSelectorContext } from './type';

export const EditableChainSelectorContext =
  createContext<IEditableChainSelectorContext>({
    walletId: '',
    frequentlyUsedItems: [],
    frequentlyUsedItemsIds: new Set(),
    accountNetworkValues: {},
    accountDeFiOverview: {},
  });
