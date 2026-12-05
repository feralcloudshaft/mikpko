// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import platformEnv from '../platformEnv';

export function isLocalSecretEnvelopeKeyLossDevBuild() {
  return (
    platformEnv.isLocalDevelopmentBuild === true &&
    !platformEnv.isProduction &&
    !platformEnv.isE2E
  );
}
