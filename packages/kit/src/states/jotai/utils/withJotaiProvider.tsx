// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Provider } from 'jotai';

export function withJotaiProvider<P>(WrappedComponent: React.ComponentType<P>) {
  return function WithProvider(props: P) {
    return (
      <Provider>
        <WrappedComponent {...(props as any)} />
      </Provider>
    );
  };
}
