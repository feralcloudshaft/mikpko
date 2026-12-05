// free signals: https://194-242-56-10.sslip.io/m/gh
import { useCallback } from 'react';

import { useSettingsPersistAtom } from '@onekeyhq/kit-bg/src/states/jotai/atoms/settings';
import platformEnv from '@onekeyhq/shared/src/platformEnv';
import { EHardwareTransportType } from '@onekeyhq/shared/types';

function useShouldRejectDappAction() {
  const [{ hardwareTransportType }] = useSettingsPersistAtom();
  const shouldRejectDappAction = useCallback(() => {
    if (
      platformEnv.isExtensionUiStandaloneWindow ||
      platformEnv.isExtensionUiPopup
    ) {
      return hardwareTransportType !== EHardwareTransportType.WEBUSB;
    }
    return true;
  }, [hardwareTransportType]);

  return {
    shouldRejectDappAction,
  };
}

export default useShouldRejectDappAction;
