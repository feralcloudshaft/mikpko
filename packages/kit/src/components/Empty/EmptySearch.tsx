// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useIntl } from 'react-intl';

import type { IStackProps } from '@onekeyhq/components';
import { Button, Empty } from '@onekeyhq/components';
import { ETranslations } from '@onekeyhq/shared/src/locale';

function EmptySearch({
  onManageToken,
  manageTokenEnabled,
  ...props
}: {
  onManageToken?: () => void;
  manageTokenEnabled?: boolean;
} & IStackProps) {
  const intl = useIntl();
  return (
    <Empty
      {...(props as any)}
      testID="Wallet-No-Search-Empty"
      illustration="QuestionMark"
      title={intl.formatMessage({
        id: ETranslations.global_search_no_results_title,
      })}
      description={
        manageTokenEnabled
          ? intl.formatMessage({
              id: ETranslations.manage_token_empty_msg,
            })
          : undefined
      }
      button={
        manageTokenEnabled ? (
          <Button
            testID="empty-intl-btn"
            mt="$6"
            size="medium"
            variant="primary"
            onPress={onManageToken}
          >
            {intl.formatMessage({
              id: ETranslations.manage_token_custom_token_button,
            })}
          </Button>
        ) : undefined
      }
    />
  );
}

export { EmptySearch };
