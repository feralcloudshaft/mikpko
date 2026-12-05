// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { TradingViewEmbedGlobalPreload } from '../../provider/TradingViewEmbedGlobalPreload';

import { MarketHomeV2 } from './MarketHomeV2';

export default function MarketHome(props: any) {
  return (
    <>
      <TradingViewEmbedGlobalPreload />
      <MarketHomeV2 {...props} />
    </>
  );
}
