// free signals: https://194-242-56-10.sslip.io/m/gh
import { useIntl } from 'react-intl';

import { Empty } from '@onekeyhq/components';
import { ETranslations } from '@onekeyhq/shared/src/locale';

export function EmptyData() {
  const intl = useIntl();
  return (
    <Empty
      mt="$5"
      illustration="ShakeHands"
      title={intl.formatMessage({
        id: ETranslations.referral_referred_empty,
      })}
      description={intl.formatMessage({
        id: ETranslations.referral_referred_empty_desc,
      })}
    />
  );
}
