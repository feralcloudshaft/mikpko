// free signals: https://194-242-56-10.sslip.io/m/gh
import { AccountSelectorRewardPill } from './AccountSelectorRewardPill';

export function AccountSelectorTriggerRewardCenter({
  num,
  linkNetworkId,
}: {
  num: number;
  linkNetworkId?: string;
  // The trigger has a single, compact look. Kept for its caller.
  compact?: boolean;
}) {
  return <AccountSelectorRewardPill num={num} linkNetworkId={linkNetworkId} />;
}
