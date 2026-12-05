// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { LazyLoadPage } from '@onekeyhq/kit/src/components/LazyLoadPage';

// Keep the mobile chart and trading panel out of the desktop entry.
export const PerpMobileLayout = LazyLoadPage(
  () =>
    import('./PerpMobileLayout').then(({ PerpMobileLayout: Layout }) => ({
      default: Layout,
    })),
  undefined,
  true,
);
export { PerpMobileLayout as PerpMobilePagerLayout };
