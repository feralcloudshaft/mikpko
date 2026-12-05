// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { reactNavigationIntegration } from '@sentry/react-native';

export const navigationIntegration = reactNavigationIntegration({
  enableTimeToInitialDisplay: true,
});
