import { readFile, mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve, dirname } from "node:path";
import { pathToFileURL } from "node:url";

// Public source files are inspected offline. Proximity never verifies a signal mapping.
export function parseCsv(text) {
  const rows = []; let row = [], field = "", quoted = false;
  text = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (quoted && text[i + 1] === '"') { field += '"'; i++; }
      else if (quoted || field === "") quoted = !quoted;
      else throw Error("CSV 필드의 따옴표 위치가 잘못됐습니다.");
    } else if (!quoted && (c === "," || c === "\n" || c === "\r")) {
      row.push(field); field = "";
      if (c !== ",") {
        if (row.some(v => v !== "")) rows.push(row);
        row = [];
        if (c === "\r" && text[i + 1] === "\n") i++;
      }
    } else field += c;
  }
  if (quoted) throw Error("CSV 따옴표가 닫히지 않았습니다.");
  row.push(field); if (row.some(v => v !== "")) rows.push(row);
  const headers = rows.shift() || [];
  if (!headers.length || new Set(headers).size !== headers.length) throw Error("CSV 헤더가 없거나 중복됩니다.");
  return rows.map((values, index) => {
    if (values.length !== headers.length) throw Error(`CSV ${index + 2}행의 열 개수가 다릅니다.`);
    return Object.fromEntries(headers.map((key, i) => [key, values[i]]));
  });
}

function coordinates(lat, lon) {
  if (lat === undefined || lon === undefined || !String(lat).trim() || !String(lon).trim()) return null;
  lat = Number(lat); lon = Number(lon);
  return Number.isFinite(lat) && Number.isFinite(lon) && lat >= 33 && lat <= 39 && lon >= 124 && lon <= 132
    ? { latitude: lat, longitude: lon } : null;
}
export function distanceMeters(a, b) {
  const rad = n => n * Math.PI / 180;
  const x = Math.sin(rad(b.latitude - a.latitude) / 2) ** 2
    + Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(rad(b.longitude - a.longitude) / 2) ** 2;
  return 6371008.8 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(Math.max(0, 1 - x)));
}
export function buildCandidates(crosswalkRows, intersectionRows, radius = 120) {
  if (!Number.isFinite(radius) || radius <= 0 || radius > 500) throw Error("후보 반경은 0 초과 500m 이하여야 합니다.");
  const grid = new Map(), ids = new Set(); let invalidIntersections = 0, invalidCrosswalks = 0;
  for (const row of intersectionRows) {
    const point = coordinates(row.MAP_CTPT_INT_LAT, row.MAP_CTPT_INT_LOT);
    const id = row.ITST_ID?.trim();
    if (!point || !id) { invalidIntersections++; continue; }
    if (ids.has(id)) throw Error(`중복 교차로 ID: ${id}`);
    ids.add(id);
    const key = `${Math.floor(point.latitude * 100)},${Math.floor(point.longitude * 100)}`;
    if (!grid.has(key)) grid.set(key, []);
    grid.get(key).push({ intersectionId: id, name: row.ITST_NM, ...point });
  }
  const candidates = []; let eligibleCrosswalks = 0;
  for (const row of crosswalkRows) {
    if (row["시도명"] !== "서울특별시" || row["보행등유무"] !== "Y") continue;
    eligibleCrosswalks++;
    const point = coordinates(row["위도"], row["경도"]);
    if (!point || !row["횡단보도관리번호"]) { invalidCrosswalks++; continue; }
    const nearby = [], y = Math.floor(point.latitude * 100), x = Math.floor(point.longitude * 100);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      for (const intersection of grid.get(`${y + dy},${x + dx}`) || []) {
        const distance = distanceMeters(point, intersection);
        if (distance <= radius) nearby.push({ ...intersection, distanceMeters: Math.round(distance * 10) / 10 });
      }
    }
    nearby.sort((a, b) => a.distanceMeters - b.distanceMeters || a.intersectionId.localeCompare(b.intersectionId));
    if (!nearby.length) continue;
    candidates.push({ facilityId: row["횡단보도관리번호"], district: row["시군구명"], address: row["소재지지번주소"],
      ...point, sourceDate: row["데이터기준일자"], status: "needs-review", verified: false, signalDirection: null,
      intersections: nearby.slice(0, 3) });
  }
  return { summary: { sourceCrosswalkRows: crosswalkRows.length, sourceIntersectionRows: intersectionRows.length,
    eligibleCrosswalks, invalidCrosswalks, invalidIntersections, candidateCount: candidates.length, radiusMeters: radius }, candidates };
}

async function load(path, encoding, required) {
  const bytes = await readFile(path), text = new TextDecoder(encoding, { fatal: true }).decode(bytes);
  const rows = parseCsv(text);
  if (!rows.length || required.some(key => !(key in rows[0]))) throw Error(`필수 열이 없습니다: ${required.join(", ")}`);
  return { rows, sha256: createHash("sha256").update(bytes).digest("hex"), rowCount: rows.length };
}
async function main() {
  const [crosswalkPath, intersectionPath, outputPath] = process.argv.slice(2);
  if (!crosswalkPath || !intersectionPath || !outputPath) throw Error("사용법: node scripts/catalog-candidates.mjs <횡단보도.csv> <교차로.csv> <출력.json>");
  if ([crosswalkPath, intersectionPath].some(p => resolve(p) === resolve(outputPath))) throw Error("원본 파일을 출력으로 덮어쓸 수 없습니다.");
  const crosswalks = await load(crosswalkPath, "euc-kr", ["시도명", "보행등유무", "횡단보도관리번호", "위도", "경도"]);
  const intersections = await load(intersectionPath, "utf-8", ["ITST_ID", "ITST_NM", "MAP_CTPT_INT_LAT", "MAP_CTPT_INT_LOT"]);
  const report = buildCandidates(crosswalks.rows, intersections.rows);
  report.sources = [
    { kind: "crosswalks", url: "https://data.seoul.go.kr/dataList/OA-22906/S/1/datasetView.do", encoding: "euc-kr", sha256: crosswalks.sha256 },
    { kind: "intersections", url: "https://t-data.seoul.go.kr/dataprovide/trafficdataviewfile.do?data_id=10144", encoding: "utf-8", sha256: intersections.sha256 },
  ];
  await mkdir(dirname(resolve(outputPath)), { recursive: true });
  await writeFile(outputPath, JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify(report.summary, null, 2));
}
if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) await main();
