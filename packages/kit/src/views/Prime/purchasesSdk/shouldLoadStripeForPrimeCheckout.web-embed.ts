// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// web-embed hosts the embedded checkout for Android builds. Keep it free of
// the checkout-mode module, which pulls in the background API.
export async function shouldLoadStripeForPrimeCheckout() {
  return true;
}

export async function loadStripeJsForPrimeCheckout() {
  await import('@onekeyhq/shared/src/modules3rdParty/stripe-v3');
}
