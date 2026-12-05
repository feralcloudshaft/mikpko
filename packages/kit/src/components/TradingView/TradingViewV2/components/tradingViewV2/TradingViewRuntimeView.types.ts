// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { IWebViewProps } from '@onekeyhq/kit/src/components/WebView';

export interface ITradingViewRuntimeViewProps extends IWebViewProps {
  onChartError?: () => void;
  onChartReady?: () => void;
  onVisualReady?: () => void;
}
