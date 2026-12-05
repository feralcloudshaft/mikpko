// free signals: https://194-242-56-10.sslip.io/m/gh
import { AccountSelectorTriggerBase } from './AccountSelectorTriggerBase';

export function AccountSelectorTriggerSwap({ num }: { num: number }) {
  return (
    <AccountSelectorTriggerBase
      horizontalLayout
      autoWidthForHome
      num={num}
      linkNetwork={false}
      editable
    />
  );
}
