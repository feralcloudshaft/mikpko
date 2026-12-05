// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type {
  IJPushRemotePushMessageInfo,
  INotificationPushMessageInfo,
} from '@onekeyhq/shared/types/notification';

import { NotificationHandlerContainer } from './NotificationHandlerContainer';

export function ColdStartByNotification() {
  return <NotificationHandlerContainer />;
}

ColdStartByNotification.launchNotification =
  null as IJPushRemotePushMessageInfo | null;

ColdStartByNotification.localLaunchNotification = null as
  | (INotificationPushMessageInfo & { notificationId: string })
  | null;

ColdStartByNotification.initialNotificationTask = undefined as
  | Promise<boolean>
  | undefined;
