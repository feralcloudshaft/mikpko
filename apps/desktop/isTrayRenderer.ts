// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function isTrayRenderer() {
  return (
    typeof globalThis.location !== 'undefined' &&
    new URLSearchParams(globalThis.location.search).get('render') === 'tray'
  );
}
