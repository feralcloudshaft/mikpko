// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type {
  IUseNativePortalLifecycleProps,
  IUseNativePortalLifecycleResult,
} from './nativePortalLifecycleTypes';

export function useNativePortalLifecycle({
  isOpen,
  sheetProps,
}: IUseNativePortalLifecycleProps): IUseNativePortalLifecycleResult {
  return {
    shouldUseNativePortalLifecycle: false,
    isNativePortalMounted: false,
    popoverOpen: isOpen,
    resolvedSheetProps: sheetProps,
  };
}
