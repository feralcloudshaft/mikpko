// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Profiler } from 'react';
import type { ProfilerOnRenderCallback, ReactNode } from 'react';

import {
  isPerpsPerfCensusEnabled,
  recordPerpsCensus,
} from '@onekeyhq/shared/src/performance/perpsPerfCensus';

const handleRender: ProfilerOnRenderCallback = (id, _phase, actualDuration) => {
  recordPerpsCensus(`main.render.${id}`, actualDuration);
};

/**
 * Records commit count and render ms of a Perps subtree into the Perps data
 * path census. Renders children untouched when the census is disabled.
 */
export function PerpsCensusProfiler({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  if (!isPerpsPerfCensusEnabled()) {
    return children;
  }
  return (
    <Profiler id={id} onRender={handleRender}>
      {children}
    </Profiler>
  );
}
