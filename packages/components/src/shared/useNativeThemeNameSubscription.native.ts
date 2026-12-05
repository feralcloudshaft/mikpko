// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useThemeName } from '@tamagui/web';

export function useNativeThemeNameSubscription() {
  // Raw theme values passed to native components need a React subscription.
  useThemeName();
}
