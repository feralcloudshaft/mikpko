// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createContext } from 'react';

import type { IAddressLookalikeCheck } from './types';

export const AddressInputContext = createContext<{
  networkId?: string;
  accountId?: string;
  name?: string;
  hideNonBackedUpWallet?: boolean;
  isLookalikeAddress?: IAddressLookalikeCheck;
}>({});
