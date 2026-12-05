// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createMMKV } from 'react-native-mmkv';

const mmkvDevSettingStorageInstance = createMMKV({
  id: `onekey-app-dev-setting`,
});
export default mmkvDevSettingStorageInstance;
