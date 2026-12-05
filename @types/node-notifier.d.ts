// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
declare module 'node-notifier' {
  interface INotificationOptions {
    title?: string;
    message?: string;
    icon?: string;
    sound?: boolean | string;
    wait?: boolean;
    timeout?: number | false;
  }

  interface INodeNotifier {
    notify(message: string | INotificationOptions): void;
  }

  const notifier: INodeNotifier;
  export default notifier;
}
