// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { PropsWithChildren } from 'react';

import type { ColorTokens, TamaguiElement } from '../shared/tamagui';

export type IPropsWithTestId<T = unknown> = T & {
  testID?: string;
} & PropsWithChildren;

export type IElement = TamaguiElement;
export type IColorTokens = ColorTokens;
