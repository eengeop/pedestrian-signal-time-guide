import { catalogRecords } from "./catalog-data.js";
import { parseSeoulSignal } from "./signal-response.js";

const DIRECTIONS = new Set(["nt", "et", "st", "wt", "ne", "se", "sw", "nw"]);
const text = value => typeof value === "string" && value.trim().length > 0;
const url = value => {
  try { return new URL(value).protocol === "https:"; } catch { return false; }
};
function validDate(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)
    && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

// The same compiled list drives pins, saved crossings and manual signal lookup.
// Invalid approved records stop the build instead of silently publishing bad mappings.
export function compileCatalog(records) {
  if (!Array.isArray(records)) throw Error("지원 카탈로그는 배열이어야 합니다.");
  const ids = new Set(), supported = [];
  for (const item of records) {
    if (!item || !text(item.id) || !/^[a-z0-9-]+$/.test(item.id) || ids.has(item.id)) throw Error("카탈로그 ID가 없거나 중복됩니다.");
    ids.add(item.id);
    if (!["approved", "needs-review", "retired"].includes(item.status)) throw Error(`잘못된 검수 상태: ${item.id}`);
    if (item.status !== "approved") continue;
    const review = item.verification;
    if (!text(item.name) || !text(item.direction) || !/^\d{1,5}$/.test(item.intersectionId)
      || !DIRECTIONS.has(item.signalDirection) || !url(item.locationSource)
      || !Number.isFinite(item.latitude) || item.latitude < -90 || item.latitude > 90
      || !Number.isFinite(item.longitude) || item.longitude < -180 || item.longitude > 180
      || !["intersection", "crosswalk"].includes(item.coordinatePrecision)
      || !review || !validDate(review.checkedOn) || !text(review.checkedBy) || !text(review.note)
      || !["user-report", "official-mapping", "field-record", "rule-map-review", "single-map-review"].includes(review.method) || !url(review.reference)) {
      throw Error(`공개할 검수 근거·위치·보행 방향이 불완전합니다: ${item.id}`);
    }
    if (review.method === "single-map-review") {
      const single=review.standaloneEvidence;
      if (!single || single.candidateFacilityCount!==1
        || !Number.isFinite(single.centerDistanceMeters) || single.centerDistanceMeters<0 || single.centerDistanceMeters>=10
        || !Array.isArray(single.providedDirections) || single.providedDirections.length!==1 || single.providedDirections[0]!==item.signalDirection
        || !DIRECTIONS.has(single.originalSuggestedDirection)
        || !Array.isArray(single.originalReasons) || !single.originalReasons.includes('near-center')
        || single.originalReasons.some(reason=>!['near-center','sector-boundary','no-straight-group'].includes(reason)))
        throw Error(`단일 시설·제어기·유일 보행 필드 대조 근거가 불완전합니다: ${item.id}`);
    }
    if (["rule-map-review","single-map-review"].includes(review.method)) {
      const evidence = review.signalCheck;
      if (!text(item.facilityId) || !url(review.mapSource) || !text(review.roadReview)
        || !evidence || !/^\d{4}-\d{2}-\d{2}T/.test(evidence.checkedAt)
        || !Number.isFinite(Date.parse(evidence.checkedAt)) || !/^[a-f0-9]{64}$/.test(evidence.payloadSha256)
        || evidence.upstreamCalls !== 1 || !Number.isInteger(evidence.quotaUsed) || evidence.quotaUsed < 1 || evidence.quotaUsed > 950) {
        throw Error(`공식 규칙·지도·수동 조회 근거가 불완전합니다: ${item.id}`);
      }
      parseSeoulSignal({ itstId: item.intersectionId, trsmUtcTime: evidence.transmittedAt,
        [item.signalDirection + "PdsgStatNm"]: evidence.state,
        [item.signalDirection + "PdsgRmdrCs"]: evidence.remainingTenths }, item, Date.parse(evidence.checkedAt));
    }
    if (item.regionCode !== "11" || item.provider !== "seoul") continue;
    const { id, name, latitude, longitude, regionCode, provider, intersectionId, direction, signalDirection, coordinatePrecision } = item;
    supported.push(Object.freeze({ id, name, latitude, longitude, regionCode, provider, intersectionId, district:item.district || null,
      direction, signalDirection, coordinatePrecision, verificationMethod: review.method, verified: true }));
  }
  return Object.freeze(supported);
}

export const crosswalks = compileCatalog(catalogRecords);
const byId = new Map(crosswalks.map(item => [item.id, item]));
export const findSupportedCrosswalk = id => byId.get(id);
