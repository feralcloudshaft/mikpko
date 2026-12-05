// free signals: https://194-242-56-10.sslip.io/m/gh
import { EAtomNames } from '../atomNames';
import { globalAtom } from '../utils';

export const {
  target: onboardingConnectWalletLoadingAtom,
  use: useOnboardingConnectWalletLoadingAtom,
} = globalAtom<boolean>({
  name: EAtomNames.onboardingConnectWalletLoadingAtom,
  initialValue: false,
});

// onboardingCloudBackupListRefreshAtom
export const {
  target: onboardingCloudBackupListRefreshAtom,
  use: useOnboardingCloudBackupListRefreshAtom,
} = globalAtom<number>({
  name: EAtomNames.onboardingCloudBackupListRefreshAtom,
  initialValue: 0,
});
