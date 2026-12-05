// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import '@onekeyhq/components/src/hocs/Provider/web-fonts.css';
import { KitProvider } from '@onekeyhq/kit';
import { debugLandingLog } from '@onekeyhq/shared/src/performance/init';
import '@onekeyhq/shared/src/web/index.css';

export default function App(props: any) {
  if (process.env.NODE_ENV !== 'production') {
    debugLandingLog('App render');
  }
  return <KitProvider {...props} />;
}
