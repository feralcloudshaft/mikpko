// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { IDApp } from '@onekeyhq/shared/types/discovery';

import { DiscoveryItemCard } from '../../components/DiscoveryItemCard';

import type { IMatchDAppItemType } from '../../types';

export function TrendingSectionItem({
  logo,
  title,
  url,
  dApp,
  handleOpenWebSite,
  isLoading,
}: {
  logo?: string;
  title: string;
  url: string;
  dApp: IDApp;
  handleOpenWebSite: ({ dApp, webSite }: IMatchDAppItemType) => void;
  isLoading?: boolean;
}) {
  return (
    <DiscoveryItemCard
      logo={logo}
      title={title}
      url={url}
      dApp={dApp}
      isAd={dApp.isAd}
      handleOpenWebSite={handleOpenWebSite}
      isLoading={isLoading}
    />
  );
}
