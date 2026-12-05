// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { locale as LocalizationLocale } from '@onekeyhq/shared/src/modules3rdParty/localization';

import type { ISystemLocaleMethods } from './type';

const methods: ISystemLocaleMethods = {
  getSystemLocale: () => LocalizationLocale,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  initSystemLocale: async () => {},
};

export default methods;
