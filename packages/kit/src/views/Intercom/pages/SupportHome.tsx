// free signals: https://194-242-56-10.sslip.io/m/gh
import { SupportInbox } from '../components/SupportInbox';
import { SupportSessionBoundary } from '../components/SupportSessionBoundary';

export default function SupportHome() {
  return (
    <SupportSessionBoundary>
      {(props) => <SupportInbox {...props} initialTab="home" />}
    </SupportSessionBoundary>
  );
}
