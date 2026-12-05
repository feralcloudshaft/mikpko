// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { fetchMarketTokenListLight } from '@onekeyhq/kit/src/views/Market/utils/marketLightApi';

import type {
  IFetchMarketTokenListForPlatformOptions,
  IMarketTokenListRequestParams,
} from './marketTokenListPlatformApiTypes';

const fetchMarketTokenListForPlatform = (
  params: IMarketTokenListRequestParams,
  options?: IFetchMarketTokenListForPlatformOptions,
) => fetchMarketTokenListLight(params, options);

export { fetchMarketTokenListForPlatform };
