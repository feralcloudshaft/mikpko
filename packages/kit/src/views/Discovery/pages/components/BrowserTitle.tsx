// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useIntl } from 'react-intl';

import { SizableText } from '@onekeyhq/components';
import { ETranslations } from '@onekeyhq/shared/src/locale';

export function BrowserTitle() {
  const intl = useIntl();

  return (
    <SizableText size="$headingLg" color="$text">
      {intl.formatMessage({
        id: ETranslations.global_browser,
      })}
    </SizableText>
  );
}
