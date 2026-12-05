// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { type PropsWithChildren, memo } from 'react';

import { SendConfirmProviderMirrorBase } from './SendConfirmProviderMirrorBase';
import { useSendConfirmContextStoreInitData } from './SendConfirmRootProvider';

export const SendConfirmProviderMirror = memo((props: PropsWithChildren) => {
  const data = useSendConfirmContextStoreInitData();
  return <SendConfirmProviderMirrorBase {...props} data={data} />;
});
SendConfirmProviderMirror.displayName = 'SendConfirmProviderMirror';
