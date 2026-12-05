// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export const getVersion = ({
  version,
  miniVersion,
  minVersion,
}: {
  version?: number[];
  miniVersion?: number[];
  minVersion?: number[];
}) => {
  const latestVersion = (miniVersion ?? minVersion ?? version)?.join('.');
  return {
    latestVersion,
  };
};
