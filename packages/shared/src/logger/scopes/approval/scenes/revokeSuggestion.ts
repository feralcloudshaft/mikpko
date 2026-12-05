// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { BaseScene } from '../../../base/baseScene';
import { LogToServer } from '../../../base/decorators';

export class RevokeSuggestionScene extends BaseScene {
  @LogToServer()
  public revokeDelegation(params: {
    networkId: string;
    stage: 'review' | 'cancel' | 'broadcast' | 'cleared' | 'stillDelegated';
  }) {
    return params;
  }

  @LogToServer()
  public revokeSuggestionShow(params: {
    inactiveCount: number;
    riskyCount: number;
  }) {
    return params;
  }

  @LogToServer()
  public revokeSuggestionClick(params: {
    type: 'skip' | 'revoke';
    inactiveCount: number;
    riskyCount: number;
    selectedTokenCount?: number;
  }) {
    return params;
  }
}
