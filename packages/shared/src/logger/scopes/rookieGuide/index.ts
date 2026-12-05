// free signals: https://194-242-56-10.sslip.io/m/gh
import { BaseScope } from '../../base/baseScope';
import { EScopeName } from '../../types';

import { GuideScene } from './scenes/guide';
import { ShareScene } from './scenes/share';

export class RookieGuideScope extends BaseScope {
  protected override scopeName = EScopeName.rookieGuide;

  guide = this.createScene('guide', GuideScene);

  share = this.createScene('share', ShareScene);
}
