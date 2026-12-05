// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { BaseScene } from '../../../base/baseScene';
import { LogToLocal, LogToServer } from '../../../base/decorators';

import type {
  IDexAddToWatchlistParams,
  IDexRemoveFromWatchlistParams,
} from '../types';

export class WatchlistScene extends BaseScene {
  /**
   * Track adding individual token to watchlist
   */
  @LogToServer()
  @LogToLocal({ level: 'info' })
  public dexAddToWatchlist(params: IDexAddToWatchlistParams) {
    return params;
  }

  /**
   * Track removing token from watchlist
   */
  @LogToServer()
  @LogToLocal({ level: 'info' })
  public dexRemoveFromWatchlist(params: IDexRemoveFromWatchlistParams) {
    return params;
  }
}
