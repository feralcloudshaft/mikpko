// free signals: https://194-242-56-10.sslip.io/m/gh
import { Stack } from '@onekeyhq/components';
import type { IStackProps } from '@onekeyhq/components';

export function RiskApprovalsDot(props: IStackProps) {
  return (
    <Stack
      w="$3"
      h="$3"
      borderRadius="$full"
      bg="$bgCriticalStrong"
      borderWidth="$0.5"
      borderColor="$bgApp"
      pointerEvents="none"
      {...props}
    />
  );
}
