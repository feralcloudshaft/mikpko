// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createContext } from 'react';

export const SignatureContext = createContext<{
  networkId?: string;
  setNetworkId?: (networkId: string) => void;
  searchContent?: string;
  setSearchContent?: (searchContent: string) => void;
}>({});
