// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createContext, useContext } from 'react';

export const ShareEventsContext = createContext<{
  onHistory?: (params?: { filterType?: string }) => void;
}>({});

export const useShareEvents = () => {
  return useContext(ShareEventsContext);
};
