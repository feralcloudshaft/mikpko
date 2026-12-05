// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useIntl } from 'react-intl';

import { Button, Heading, XStack } from '@onekeyhq/components';
import { ETranslations } from '@onekeyhq/shared/src/locale';

export function DappSearchModalSectionHeader({
  title,
  onMorePress,
}: {
  title: string;
  onMorePress: () => void;
}) {
  const intl = useIntl();
  return (
    <XStack px="$5" pb="$2" alignItems="center" justifyContent="space-between">
      <Heading size="$headingMd">{title}</Heading>
      <Button
        variant="tertiary"
        size="medium"
        onPressIn={onMorePress}
        testID="discovery-intl-btn"
      >
        {intl.formatMessage({ id: ETranslations.explore_see_all })}
      </Button>
    </XStack>
  );
}
