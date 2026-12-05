// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { IDialogShowProps } from '@onekeyhq/components';
import { IMPL_TRON } from '@onekeyhq/shared/src/engine/engineConsts';
import networkUtils from '@onekeyhq/shared/src/utils/networkUtils';

import { showTronResourceDetailsDialog } from './TronResource';

export { ResourceSummary } from './ResourceSummary';

export const showResourceDetailsDialog = (
  props: IDialogShowProps & {
    accountId: string;
    networkId: string;
  },
) => {
  const { networkId } = props;

  const impl = networkUtils.getNetworkImpl({ networkId });

  switch (impl) {
    case IMPL_TRON:
      return showTronResourceDetailsDialog(props);
    default:
      return null;
  }
};
