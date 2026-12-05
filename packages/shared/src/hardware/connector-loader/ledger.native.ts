// free signals: https://194-242-56-10.sslip.io/m/gh
import type { IConnector } from '@onekeyfe/hwk-adapter-core';

// Native (iOS/Android): Ledger BLE connector from SDK
export const createLedgerConnector = async (): Promise<IConnector> => {
  const { createLedgerBleConnector } =
    await import('@onekeyfe/hwk-ledger-connector-ble');
  return createLedgerBleConnector();
};
