// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { IGooglePlayService } from './googlePlayServiceTypes';

const googlePlayService: IGooglePlayService = {
  isAvailable: () => Promise.resolve(false),
};

export default googlePlayService;
