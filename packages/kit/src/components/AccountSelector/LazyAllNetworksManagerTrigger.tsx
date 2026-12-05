// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { ComponentProps } from 'react';

import LazyLoad from '@onekeyhq/shared/src/lazyLoad';

import type { AllNetworksManagerTrigger } from './AllNetworksManagerTrigger';

export const LazyAllNetworksManagerTrigger = LazyLoad<
  ComponentProps<typeof AllNetworksManagerTrigger>
>(
  () =>
    import('./AllNetworksManagerTrigger').then((module) => ({
      default: module.AllNetworksManagerTrigger,
    })),
  undefined,
  null,
);
