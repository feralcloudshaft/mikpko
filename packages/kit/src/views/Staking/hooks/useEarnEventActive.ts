// free signals: https://194-242-56-10.sslip.io/m/gh
import { useMemo } from 'react';

export function useEarnEventActive(eventEndTime?: number) {
  const [isEventActive, effectiveTime] = useMemo(() => {
    if (typeof eventEndTime !== 'number') {
      return [false, 0];
    }
    return [eventEndTime > Date.now(), eventEndTime];
  }, [eventEndTime]);

  return {
    isEventActive,
    effectiveTime,
  };
}
