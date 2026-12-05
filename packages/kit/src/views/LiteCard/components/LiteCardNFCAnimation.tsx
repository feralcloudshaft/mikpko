// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { LottieView } from '@onekeyhq/components';

export function LiteCardNFCAnimation({
  state,
  height,
}: {
  state: 'searching' | 'connecting';
  height: number;
}) {
  return (
    <LottieView
      source={
        state === 'connecting'
          ? require('@onekeyhq/kit/assets/animations/connect_onekeylite_connecting.json')
          : require('@onekeyhq/kit/assets/animations/connect_onekeylite_searching.json')
      }
      height={height}
    />
  );
}
