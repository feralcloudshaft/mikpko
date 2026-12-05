// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { ComponentProps } from 'react';

import { useIntl } from 'react-intl';

import { Button } from '@onekeyhq/components';
import {
  useIsSinglePresetAtom,
  useSendSelectedFeeAtom,
} from '@onekeyhq/kit/src/states/jotai/contexts/signatureConfirm';
import { getFeeLabel } from '@onekeyhq/shared/src/utils/feeUtils';

import { SignatureConfirmTestIDs } from '../../testIDs';

type IProps = ComponentProps<typeof Button> & {
  disabled?: boolean;
  onPress?: () => void;
};

function TxFeeSelectorTrigger(props: IProps) {
  const intl = useIntl();
  const { disabled, onPress, ...rest } = props;

  const [sendSelectedFee] = useSendSelectedFeeAtom();
  const [isSinglePreset] = useIsSinglePresetAtom();

  return (
    <Button
      testID={SignatureConfirmTestIDs.TxFeeSelectorTrigger}
      onPress={onPress}
      disabled={disabled}
      size="small"
      variant="tertiary"
      iconAfter="ChevronGrabberVerOutline"
      {...rest}
    >
      {intl.formatMessage({
        id: getFeeLabel({
          feeType: sendSelectedFee.feeType,
          presetIndex: sendSelectedFee.presetIndex,
          feeSource: sendSelectedFee.source,
          isSinglePreset,
        }),
      })}
    </Button>
  );
}

export { TxFeeSelectorTrigger };
