// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import platformEnv from '@onekeyhq/shared/src/platformEnv';

export function useSearchPopoverShortcutsFeatureFlag() {
  return platformEnv.isDesktop;
}

export function useSearchPopoverUIFeatureFlag() {
  return platformEnv.isDesktop || platformEnv.isExtension || platformEnv.isWeb;
}
