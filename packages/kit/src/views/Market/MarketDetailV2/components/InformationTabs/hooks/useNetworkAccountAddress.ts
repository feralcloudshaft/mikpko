// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useNetworkAccount } from './useNetworkAccount';

export function useNetworkAccountAddress(networkId: string) {
  const { accountAddress } = useNetworkAccount(networkId);

  return {
    accountAddress,
  };
}
