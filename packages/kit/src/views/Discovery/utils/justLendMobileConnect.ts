// free signals: https://194-242-56-10.sslip.io/m/gh
// JustLend checks window.tron when choosing between its injected wallet flow
// and opening TronLink externally on mobile.
export const JUST_LEND_MOBILE_PROVIDER_SCRIPT = String.raw`
;(function () {
  if (window.top !== window || window.location.origin !== 'https://app.justlend.org' ||
      typeof window.tron !== 'undefined') {
    return;
  }

  const provider = window.$onekey?.tron;
  if (provider?.isOneKey === true && typeof provider.request === 'function') {
    window.tron = provider;
  }
})();
true;
`;
