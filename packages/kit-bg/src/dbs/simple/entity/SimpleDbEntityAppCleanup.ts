// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { SimpleDbEntityBase } from '../base/SimpleDbEntityBase';

export class SimpleDbEntityAppCleanup extends SimpleDbEntityBase<{
  lastCleanupTime: number | undefined;
}> {
  entityName = 'appCleanup';

  override enableCache = true;
}
