// free signals: https://194-242-56-10.sslip.io/m/gh
import JPush from 'jpush-react-native';

import type { IDemoNotificationSdk } from './types';

JPush.addNotificationListener((event, ...others) => {
  console.log('JPUSH: addNotificationListener', event, ...others);
});
JPush.addLocalNotificationListener((event, ...others) => {
  console.log('JPUSH: addLocalNotificationListener', event, ...others);
});

const sdk: IDemoNotificationSdk = {
  init: async () => {
    // await JPush.init();
  },
  showNotification: async (_params) => {
    // await JPush.showNotification(params);
  },
};
export default sdk;
