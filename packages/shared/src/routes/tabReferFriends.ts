// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type {
  IInviteRewardRouteParams,
  IPerksOpenEntry,
  IReferralPageTab,
} from './referFriends';

export enum ETabReferFriendsRoutes {
  TabReferAFriend = 'TabReferAFriend',
  TabInviteReward = 'TabInviteReward',
  TabYourReferred = 'TabYourReferred',
  TabHardwareSalesReward = 'TabHardwareSalesReward',
  TabEarnReward = 'TabEarnReward',
  TabPerpsReward = 'TabPerpsReward',
  TabSwapReward = 'TabSwapReward',
  TabRewardDistributionHistory = 'TabRewardDistributionHistory',
  TabReferralLevel = 'TabReferralLevel',
}

export type ITabReferFriendsParamList = {
  TabReferAFriend: {
    utmSource?: string;
    code?: string;
    tab?: IReferralPageTab;
    perksEntry?: IPerksOpenEntry;
  };
  TabInviteReward: IInviteRewardRouteParams | undefined;
  TabYourReferred: undefined;
  TabHardwareSalesReward:
    | {
        showOrderDetail?: boolean;
        orderId?: string;
      }
    | undefined;
  TabEarnReward: {
    title: string;
  };
  TabPerpsReward: undefined;
  TabSwapReward: undefined;
  TabRewardDistributionHistory: undefined;
  TabReferralLevel: undefined;
};
