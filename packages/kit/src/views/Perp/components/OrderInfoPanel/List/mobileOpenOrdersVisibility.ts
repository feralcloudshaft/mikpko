// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function shouldRenderMobileOpenOrdersNativeTree({
  isNative,
  isMobile,
  isPanelActive,
}: {
  isNative: boolean;
  isMobile?: boolean;
  isPanelActive?: boolean;
}) {
  return !(isNative && isMobile && isPanelActive === false);
}
