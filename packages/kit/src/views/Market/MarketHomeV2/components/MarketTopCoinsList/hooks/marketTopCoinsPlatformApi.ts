// free signals: https://194-242-56-10.sslip.io/m/gh
import backgroundApiProxy from '@onekeyhq/kit/src/background/instance/backgroundApiProxy';

const fetchMarketTopCoinsForPlatform = (type: string) =>
  backgroundApiProxy.serviceMarket.fetchMarketAssetList({
    currency: 'usd',
    limit: 100,
    page: 1,
    type,
  });

export { fetchMarketTopCoinsForPlatform };
