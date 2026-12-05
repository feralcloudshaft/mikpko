// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { SizableText, Stack } from '@onekeyhq/components';

export function ChartUnavailable({
  height,
  testID,
}: {
  height?: number;
  testID?: string;
}) {
  return (
    <Stack
      flex={height === undefined ? 1 : undefined}
      h={height}
      w="100%"
      ai="center"
      jc="center"
      px="$4"
      testID={testID}
    >
      <SizableText size="$bodyMd" color="$textSubdued" textAlign="center">
        Charts are not supported on this device.
      </SizableText>
    </Stack>
  );
}
