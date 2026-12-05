// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useIntl } from 'react-intl';

import { Notice } from '@onekeyhq/components';
import { ETranslations } from '@onekeyhq/shared/src/locale';
import platformEnv from '@onekeyhq/shared/src/platformEnv';

export function FirmwareUpdateWarningMessage() {
  const intl = useIntl();
  return (
    <Notice
      type="warning"
      title={intl.formatMessage({
        id: platformEnv.isNative
          ? ETranslations.update_keep_bluetooth_connected_and_app_active
          : ETranslations.update_keep_usb_connected_and_app_active,
      })}
      mb="$5"
    />
  );
}
