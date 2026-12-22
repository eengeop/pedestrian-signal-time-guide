const DIRECTIONS = new Set(["nt", "ne", "et", "se", "st", "sw", "wt", "nw"]);
const STATES = new Set(["stop-And-Remain", "protected-Movement-Allowed", "permissive-Movement-Allowed"]);

// Do not interpret special/indeterminate timing values as an exact countdown.
// This is a conservative application limit, not a claim about the Seoul API's sentinel semantics.
export function isExactRemainingTenths(value) {
  return Number.isInteger(value) && value >= 0 && value < 36000;
}

function records(value, depth = 0) {
  if (depth > 8 || value == null) return [];
  if (typeof value === "string") {
    try { return records(JSON.parse(value), depth + 1); } catch { return []; }
  }
  if (Array.isArray(value)) return value.flatMap(item => records(item, depth + 1));
  if (typeof value !== "object") return [];
  if ("itstId" in value || "ITST_ID" in value) return [value];
  return Object.values(value).flatMap(item => records(item, depth + 1));
}

function readSignalObservation(payload, crosswalk, now) {
  const direction = crosswalk.signalDirection;
  if (!DIRECTIONS.has(direction)) throw Error("신호 방향 설정이 없습니다.");
  const matches = records(payload).filter(item => String(item.itstId ?? item.ITST_ID) === crosswalk.intersectionId);
  if (matches.length !== 1) throw Error("교차로 응답을 하나로 확인할 수 없습니다.");
  const record = matches[0];
  const stateKey = direction + "PdsgStatNm";
  const remainingKey = direction + "PdsgRmdrCs";
  const upperPrefix = direction.toUpperCase() + "_PDSG_";
  const state = record[stateKey] ?? record[upperPrefix + "STAT_NM"];
  const rawRemaining = record[remainingKey] ?? record[upperPrefix + "RMDR_CS"];
  const rawTransmitted = record.trsmUtcTime ?? record.TRSM_UTC_TIME;
  if (!STATES.has(state) || rawRemaining == null || rawTransmitted == null) throw Error("보행신호 데이터가 누락됐습니다.");
  const remainingTenths = Number(rawRemaining), transmittedAt = Number(rawTransmitted);
  if ((typeof rawRemaining !== "number" && (typeof rawRemaining !== "string" || !rawRemaining.trim()))
    || !Number.isFinite(remainingTenths) || remainingTenths < 0 || !Number.isFinite(transmittedAt)) throw Error("보행신호 잔여시간을 확정할 수 없습니다.");
  if (now - transmittedAt > 7000 || now - transmittedAt < -3000) throw Error("서울시 신호 자료가 지연되어 시간을 숨겼습니다.");
  return { state, remainingTenths, transmittedAt };
}

// Historical evidence validates the record as received; it never supplies a live countdown.
export function validateRecordedSignalObservation(payload, crosswalk, recordedAt) {
  readSignalObservation(payload, crosswalk, recordedAt);
}

export function parseSeoulSignal(payload, crosswalk, now = Date.now()) {
  const observation = readSignalObservation(payload, crosswalk, now);
  if (!isExactRemainingTenths(observation.remainingTenths)) throw Error("보행신호 잔여시간을 확정할 수 없습니다.");
  return observation;
}
