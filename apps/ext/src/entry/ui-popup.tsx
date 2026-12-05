// free signals: https://194-242-56-10.sslip.io/m/gh
/* oxlint-disable import-js/order */
// Runtime polyfills must execute before performance and application modules.
import '@onekeyhq/shared/src/polyfills';
import '@onekeyhq/shared/src/performance/init';

import ui from './ui';

ui.init();
