// free signals: https://194-242-56-10.sslip.io/m/gh
import platformEnv from '../platformEnv';

export const isMacStyleKeyboard =
  platformEnv.isDesktopMac ||
  platformEnv.isNativeIOS ||
  platformEnv.isRuntimeMacOSBrowser;

export const shortcutsKeys = {
  CmdOrCtrl: isMacStyleKeyboard ? '⌘' : 'Ctrl',
  Alt: isMacStyleKeyboard ? '⌥' : 'Alt',
  Shift: isMacStyleKeyboard ? '⇧' : 'Shift',
  Left: '←',
  Right: '→',
  Up: '↑',
  Down: '↓',
  Search: '/',
};
