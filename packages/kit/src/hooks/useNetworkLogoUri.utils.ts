// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export type IFetchedNetworkLogo = {
  logoUri: string;
  networkId?: string;
};

export function resolveNetworkLogoUri({
  fetchedLogo,
  logoUri,
  networkId,
}: {
  fetchedLogo: IFetchedNetworkLogo;
  logoUri?: string;
  networkId?: string;
}) {
  return (
    logoUri || (fetchedLogo.networkId === networkId ? fetchedLogo.logoUri : '')
  );
}
