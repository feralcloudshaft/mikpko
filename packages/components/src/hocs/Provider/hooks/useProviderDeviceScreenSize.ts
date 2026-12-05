// free signals: https://194-242-56-10.sslip.io/m/gh
import { createContext, useContext } from 'react';

import type { IDeviceScreenSize } from '../device';

export const ContextDeviceScreenSize =
  createContext<IDeviceScreenSize>('NORMAL');

const useProviderDeviceScreenSize = () => useContext(ContextDeviceScreenSize);
export default useProviderDeviceScreenSize;
