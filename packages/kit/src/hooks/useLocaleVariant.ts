// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useSettingsPersistAtom } from '@onekeyhq/kit-bg/src/states/jotai/atoms/settings';

import { useSystemLocale } from './useSystemLocale';

export function useLocaleVariant() {
  const [{ locale }] = useSettingsPersistAtom();
  const systemLocale = useSystemLocale();
  return locale === 'system' ? systemLocale : locale;
}
