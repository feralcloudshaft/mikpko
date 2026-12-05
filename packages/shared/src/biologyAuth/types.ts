// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type {
  AuthenticationType,
  LocalAuthenticationResult,
} from 'expo-local-authentication';

export interface IBiologyAuth {
  isSupportBiologyAuth: () => Promise<boolean>;
  biologyAuthenticate: () => Promise<LocalAuthenticationResult>;
  getBiologyAuthType: () => Promise<AuthenticationType[]>;
}
