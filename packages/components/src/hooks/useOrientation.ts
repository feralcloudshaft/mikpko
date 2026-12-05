// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useMedia } from '@onekeyhq/components/src/hooks/useStyle';
import platformEnv from '@onekeyhq/shared/src/platformEnv';

export const useIsWebHorizontalLayout = () => {
  const { gtMd } = useMedia();
  return !platformEnv.isNative && gtMd;
};
