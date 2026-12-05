// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export default function createZcashWorker(): Worker {
  return new Worker(new URL('./zcashSdkWorker.ts', import.meta.url));
}
