// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import Realm from 'realm';

export abstract class V4RealmObjectBase<T> extends Realm.Object {
  static schema: Realm.ObjectSchema;

  abstract get record(): T;
}
