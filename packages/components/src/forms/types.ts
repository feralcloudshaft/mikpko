// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { PropsWithChildren } from 'react';

export type IFormFieldProps<IValueType, T = unknown> = T & {
  name?: string;
  hasError?: boolean;
  onChange?: (value: IValueType) => void;
  onChangeForDisabled?: (value: IValueType) => void;
  value?: IValueType;
  testID?: string;
} & PropsWithChildren;
