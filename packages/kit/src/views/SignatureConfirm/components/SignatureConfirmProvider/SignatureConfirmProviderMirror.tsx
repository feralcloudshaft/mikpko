// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { type PropsWithChildren, memo } from 'react';

import { SignatureConfirmProviderMirrorBase } from './SignatureConfirmProviderMirrorBase';
import { useSignatureConfirmContextStoreInitData } from './SignatureConfirmRootProvider';

export const SignatureConfirmProviderMirror = memo(
  (props: PropsWithChildren) => {
    const data = useSignatureConfirmContextStoreInitData();
    return <SignatureConfirmProviderMirrorBase {...props} data={data} />;
  },
);
SignatureConfirmProviderMirror.displayName = 'SignatureConfirmProviderMirror';
