// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createRuntimeWalletEffectTransport } from '../../travelMode/runtimeWalletEffectTransport';

import { AppleCloudKitStorage } from './AppleCloudKitStorage';

const appleCloudKitStorage = createRuntimeWalletEffectTransport(
  new AppleCloudKitStorage(),
);

export { appleCloudKitStorage };
