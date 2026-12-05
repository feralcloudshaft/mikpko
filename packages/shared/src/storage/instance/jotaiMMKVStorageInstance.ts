// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createMMKV } from 'react-native-mmkv';

const jotaiMMKVStorageInstance = createMMKV({ id: 'onekey-jotai-states' });
export default jotaiMMKVStorageInstance;
