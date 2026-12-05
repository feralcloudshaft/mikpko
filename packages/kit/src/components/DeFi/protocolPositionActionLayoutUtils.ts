// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function resolveProtocolPositionActionDialogLayout({
  gtMd,
}: {
  gtMd: boolean;
}) {
  return {
    bodyMaxHeight: gtMd ? 420 : 360,
    feedbackMaxHeight: gtMd ? 160 : 128,
  };
}
