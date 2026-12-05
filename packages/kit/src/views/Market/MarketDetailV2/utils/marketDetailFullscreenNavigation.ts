// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { NavigationAction } from '@react-navigation/routers';

function shouldReplayFullscreenNavigationAction(action: NavigationAction) {
  return action.type === 'REPLACE';
}

export { shouldReplayFullscreenNavigationAction };
