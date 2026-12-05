// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export function getServerApiErrorMessage({
  translatedMessage,
  message,
}: {
  translatedMessage?: string;
  message?: string;
}) {
  return translatedMessage || message || 'OneKeyServer Unknown Error';
}
