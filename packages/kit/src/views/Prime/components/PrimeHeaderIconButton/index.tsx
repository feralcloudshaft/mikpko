// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Suspense, lazy } from 'react';

const PrimeHeaderIconButton = lazy(() =>
  import('./PrimeHeaderIconButton').then((m) => ({
    default: m.PrimeHeaderIconButton,
  })),
);

export function PrimeHeaderIconButtonLazy({
  visible,
  onPress,
  networkId,
}: {
  visible: boolean;
  onPress?: () => void;
  networkId?: string;
}) {
  if (!visible) {
    return null;
  }
  return (
    <Suspense fallback={null}>
      <PrimeHeaderIconButton onPress={onPress} networkId={networkId} />
    </Suspense>
  );
}
