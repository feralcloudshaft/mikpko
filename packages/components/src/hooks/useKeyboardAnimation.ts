// free signals: https://194-242-56-10.sslip.io/m/gh
import { useSharedValue } from 'react-native-reanimated';

export const useKeyboardAnimation = () => {
  const height = useSharedValue(0);
  return { height };
};
