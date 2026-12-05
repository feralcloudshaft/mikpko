// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { memo } from 'react';

import { ESwitchSize, Switch } from '@onekeyhq/components';

interface IBiologyAuthSwitchProps {
  isSupport: boolean;
  isBiologyAuthEnable: boolean;
  onChange: (checked: boolean) => void;
}

const BiologyAuthSwitch = ({
  isSupport,
  isBiologyAuthEnable,
  onChange,
}: IBiologyAuthSwitchProps) =>
  isSupport ? (
    <Switch
      testID="biology-auth-switch"
      size={ESwitchSize.small}
      value={isBiologyAuthEnable}
      onChange={onChange}
    />
  ) : null;

export default memo(BiologyAuthSwitch);
