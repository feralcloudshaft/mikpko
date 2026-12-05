// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { ETranslations } from '../locale';

export enum ETabDiscoveryRoutes {
  TabDiscovery = 'TabDiscovery',
}

export type ITabDiscoveryParamList = {
  [ETabDiscoveryRoutes.TabDiscovery]: {
    defaultTab?: ETranslations;
    earnTab?: 'assets' | 'portfolio' | 'faqs';
  };
};
