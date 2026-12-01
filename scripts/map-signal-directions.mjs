import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve, dirname } from "node:path";
import { pathToFileURL } from "node:url";
import { parseCsv } from "./catalog-candidates.mjs";

export const ruleSource = "https://t-data.seoul.go.kr/dataprovide/download.do?id=10000";
// The official sectors are 55°/35°, not eight equal 45° sectors.
export const sectors = [
  { start: 332.5, end: 27.5, group: "10", field: "nt" },
  { start: 27.5, end: 62.5, group: "50", field: "ne" },
  { start: 62.5, end: 117.5, group: "20", field: "et" },
  { start: 117.5, end: 152.5, group: "60", field: "se" },
  { start: 152.5, end: 207.5, group: "30", field: "st" },
  { start: 207.5, end: 242.5, group: "70", field: "sw" },
  { start: 242.5, end: 297.5, group: "40", field: "wt" },
  { start: 297.5, end: 332.5, group: "80", field: "nw" },
];
const normalize = x => ((x % 360) + 360) % 360;
const gap = (a, b) => Math.min(normalize(a - b), normalize(b - a));
export function directionForBearing(degrees) {
  if (!Number.isFinite(degrees)) throw Error("유효한 방위각이 필요합니다.");
  const angle = normalize(degrees);
  const sector = sectors.find(s => s.start > s.end ? angle >= s.start || angle < s.end : angle >= s.start && angle < s.end);
  return { group: sector.group, field: sector.field, boundaryMarginDegrees: Math.min(gap(angle, sector.start), gap(angle, sector.end)) };
}
export function bearingDegrees(from, to) {
  const r = Math.PI / 180, a = from.latitude * r, b = to.latitude * r, d = (to.longitude - from.longitude) * r;
  return normalize(Math.atan2(Math.sin(d) * Math.cos(b), Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b) * Math.cos(d)) / r);
}

export const reviewReasons = {
  "near-center": "중심에서 10m 미만: 중앙점·단일로 횡단보도 여부 확인",
  "far-from-center": "중심에서 60m 초과: 같은 교차로인지 확인",
  "competing-intersection": "가까운 다른 교차로가 있어 제어기 선택 확인",
  "sector-boundary": "방향 경계에서 5도 이내: 실제 도로 진입각 확인",
  "no-straight-group": "추정한 진입 그룹의 직진 차로 연결 없음: 도로 구조 확인",
  "shared-field": "동일 교차로·보행 필드에 여러 시설: 중복·분리 횡단보도 확인",
  "duplicate-facility": "중복 시설 관리번호: 원본 확인",
};

export function mapDirections(report, connections) {
  const straightGroups = new Map();
  for (const row of connections) {
    if (row.SIGNL_PERM_MUVR_NM !== "maneuverStraightAllowed") continue;
    const id = String(row.ITST_ID).trim(), group = String(Number(row.SIGNLGROUP_CD));
    if (!straightGroups.has(id)) straightGroups.set(id, new Set());
    straightGroups.get(id).add(group);
  }
  const facilities = new Map();
  for (const c of report.candidates) facilities.set(c.facilityId, (facilities.get(c.facilityId) || 0) + 1);
  const candidates = report.candidates.map(candidate => {
    const [intersection, other] = candidate.intersections;
    if (!intersection) throw Error("근접 교차로가 없는 후보입니다.");
    for (const point of [candidate, intersection]) {
      if (!Number.isFinite(point.latitude) || !Number.isFinite(point.longitude) || Math.abs(point.latitude) > 90 || Math.abs(point.longitude) > 180) throw Error("잘못된 후보 좌표입니다.");
    }
    if (!Number.isFinite(intersection.distanceMeters) || intersection.distanceMeters < 0) throw Error("잘못된 후보 거리입니다.");
    const physicalBearing = bearingDegrees(intersection, candidate);
    // Right side of an inbound vehicle: west crossing -> north ingress -> nt.
    // This is a geometric hypothesis. Skewed/curved roads need map review.
    const ingressBearing = normalize(physicalBearing + 90);
    const direction = directionForBearing(ingressBearing), reasons = [];
    if (intersection.distanceMeters < 10) reasons.push("near-center");
    if (intersection.distanceMeters > 60) reasons.push("far-from-center");
    if (other && (other.distanceMeters - intersection.distanceMeters < 20 || other.distanceMeters < intersection.distanceMeters * 1.5)) reasons.push("competing-intersection");
    if (direction.boundaryMarginDegrees <= 5) reasons.push("sector-boundary");
    if (!straightGroups.get(intersection.intersectionId)?.has(direction.group)) reasons.push("no-straight-group");
    if (facilities.get(candidate.facilityId) > 1) reasons.push("duplicate-facility");
    return { ...candidate, status: "needs-review", verified: false, signalDirection: null,
      mapping: { intersectionId: intersection.intersectionId, physicalBearingDegrees: physicalBearing,
        inferredIngressBearingDegrees: ingressBearing, suggestedSignalDirection: direction.field,
        suggestedSignalGroup: direction.group, boundaryMarginDegrees: direction.boundaryMarginDegrees,
        reasons, ruleSource, method: "radial-right-side-hypothesis" } };
  });
  const counts = new Map();
  for (const c of candidates) {
    const key = `${c.mapping.intersectionId}:${c.mapping.suggestedSignalDirection}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  const reasonCounts = {};
  for (const c of candidates) {
    if (counts.get(`${c.mapping.intersectionId}:${c.mapping.suggestedSignalDirection}`) > 1) c.mapping.reasons.push("shared-field");
    c.mapping.reviewPriority = c.mapping.reasons.length ? "geometry-review" : "rule-match";
    for (const reason of c.mapping.reasons) reasonCounts[reason] = (reasonCounts[reason] || 0) + 1;
  }
  const ruleMatches = candidates.filter(c => c.mapping.reviewPriority === "rule-match").length;
  return { ...report, summary: { ...report.summary, ruleMatches, geometryReview: candidates.length - ruleMatches, reasonCounts }, candidates };
}

async function main() {
  const [candidatePath, connectionPath, outputPath] = process.argv.slice(2);
  if (!candidatePath || !connectionPath || !outputPath) throw Error("사용법: node scripts/map-signal-directions.mjs <후보.json> <신호연결.csv> <출력.json>");
  if ([candidatePath, connectionPath].some(p => resolve(p) === resolve(outputPath))) throw Error("원본을 덮어쓸 수 없습니다.");
  const input = await readFile(candidatePath), connections = await readFile(connectionPath);
  const rows = parseCsv(new TextDecoder("utf-8", { fatal: true }).decode(connections));
  if (!rows.length || ["ITST_ID", "SIGNL_PERM_MUVR_NM", "SIGNLGROUP_CD"].some(k => !(k in rows[0]))) throw Error("신호연결 CSV 필수 열이 없습니다.");
  const result = mapDirections(JSON.parse(input), rows);
  result.mappingSources = { ruleSource, candidatesSha256: createHash("sha256").update(input).digest("hex"),
    connectionSource: "https://t-data.seoul.go.kr/dataprovide/trafficdataviewfile.do?data_id=10146",
    connectionsSha256: createHash("sha256").update(connections).digest("hex") };
  await mkdir(dirname(resolve(outputPath)), { recursive: true });
  await writeFile(outputPath, JSON.stringify(result, null, 2) + "\n");
  console.log(JSON.stringify(result.summary, null, 2));
}
if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) await main();
