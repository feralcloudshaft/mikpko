// free signals: https://194-242-56-10.sslip.io/m/gh
import { BaseScene } from '../../../base/baseScene';
import { LogToConsole } from '../../../base/decorators';

export class EventBusScene extends BaseScene {
  @LogToConsole()
  public emitToSelf(params: { eventName: string }) {
    return [params.eventName];
  }

  @LogToConsole()
  public missingOriginNodeId(params: { source: string; eventName: string }) {
    return [params.source, params.eventName];
  }
}
