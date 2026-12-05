// free signals: https://194-242-56-10.sslip.io/m/gh
export type IDemoNotificationSdk = {
  init: () => Promise<void>;
  showNotification: (params: {
    title: string;
    content: string;
    uuid: string;
  }) => Promise<void>;
};
