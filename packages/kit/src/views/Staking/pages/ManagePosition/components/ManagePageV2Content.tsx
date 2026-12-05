// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { ComponentProps } from 'react';

import { NormalManageContent } from './NormalManageContent';

type INormalManageContentProps = ComponentProps<typeof NormalManageContent>;

export function ManagePageV2Content(props: INormalManageContentProps) {
  return <NormalManageContent {...props} preferManagePageActionText />;
}
