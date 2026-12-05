// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { memo } from 'react';

import { useMedia } from '@onekeyhq/components';
import platformEnv from '@onekeyhq/shared/src/platformEnv';

import { PerpTickerBarDesktop } from './PerpTickerBarDesktop';
import {
  type IPerpTickerBarMobileProps,
  PerpTickerBarMobile,
} from './PerpTickerBarMobile';

function PerpTickerBar(props: IPerpTickerBarMobileProps) {
  const { gtMd } = useMedia();

  if (!gtMd || platformEnv.isNative) {
    return <PerpTickerBarMobile {...props} />;
  }
  return <PerpTickerBarDesktop />;
}

const PerpTickerBarMemo = memo(PerpTickerBar);
export { PerpTickerBarMemo as PerpTickerBar };
