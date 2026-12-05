// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import {
  OGProvider,
  PortalProvider,
} from '@onekeyhq/components/src/shared/tamagui';
import type { TamaguiProviderProps } from '@onekeyhq/components/src/shared/tamagui';

export const TamaguiProvider = ({
  children,
  ...props
}: TamaguiProviderProps) => {
  return (
    <OGProvider {...props}>
      <PortalProvider shouldAddRootHost>{children}</PortalProvider>
    </OGProvider>
  );
};
