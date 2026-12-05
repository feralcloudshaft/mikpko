// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { type IYStackProps, YStack } from '@onekeyhq/components';

export default function StakingFormWrapper({
  children,
  ...rest
}: IYStackProps) {
  return (
    <YStack px="$5" py="$2.5" gap="$4" {...rest}>
      {children}
    </YStack>
  );
}
