// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/**
 * Flattened `availabilitySnapshot` event params: numeric counters keyed by
 * `${source}_${target}_${status}` (including api_ip_<server IP> outcomes)
 * plus a few window/meta fields. See
 * buildAvailabilitySnapshotParams in request/availabilityAggregator.ts.
 */
export type IAvailabilitySnapshotParams = Record<string, string | number>;
