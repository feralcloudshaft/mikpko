// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Dimensions } from 'react-native';

export const isDualScreenDevice = () => {
  return false;
};

export const isRawSpanning = () => {
  return false;
};

export const isSpanning = () => {
  return isRawSpanning();
};

export const useIsSpanningInDualScreen = () => {
  return false;
};

export const useDualScreenWidth = () => {
  return Dimensions.get('window').width;
};
