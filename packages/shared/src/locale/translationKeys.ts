// free signals: https://194-242-56-10.sslip.io/m/gh
import { ETranslations } from './enum/translations';

let translationKeys: ReadonlySet<string> | undefined;

export function isKnownTranslationKey(key: string): key is ETranslations {
  translationKeys ??= new Set(Object.values(ETranslations));
  return translationKeys.has(key);
}
