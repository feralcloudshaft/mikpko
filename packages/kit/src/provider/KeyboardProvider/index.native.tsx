// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { ComponentProps } from 'react';

import { KeyboardProvider as NativeKeyboardProvider } from 'react-native-keyboard-controller';

export function KeyboardProvider({
  preload = false,
  ...props
}: ComponentProps<typeof NativeKeyboardProvider>) {
  return <NativeKeyboardProvider {...props} preload={preload} />;
}
