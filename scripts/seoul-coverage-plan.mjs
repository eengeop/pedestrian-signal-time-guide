// Offline inventory only. Does not read API keys, reserve quota, or make requests.
import { readFile, readdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { catalogRecords } from "../worker/catalog-data.js";

export function coveragePlan(mapping, checks = [], catalog = [], now = Date.now()) {
  const latest = new Map(), intersections = new Map();
  for (const check of checks) {
    const time = Date.parse(check.checkedAt);
    if (!/^\d{1,5}$/.test(check.intersectionId) || !Number.isFinite(time) || time > now
      || check.httpStatus !== 200 || !check.directions) continue;
    if (!latest.has(check.intersectionId) || time > Date.parse(latest.get(check.intersectionId).checkedAt)) latest.set(check.intersectionId, check);
  }
  const published = new Set(catalog.filter(c => c.status === "approved").map(c => c.facilityId).filter(Boolean));
  const facilities = mapping.candidates.map(c => {
    if (!c.mapping || !c.intersections?.length) throw Error("방향 계산 결과가 필요합니다.");
    for (const it of c.intersections) {
      if (!/^\d{1,5}$/.test(it.intersectionId)) throw Error("잘못된 교차로 ID입니다.");
      if (!intersections.has(it.intersectionId)) intersections.set(it.intersectionId, { intersectionId: it.intersectionId, name: it.name, facilityIds: new Set(), ruleMatchFacilityIds: new Set() });
      const entry = intersections.get(it.intersectionId); entry.facilityIds.add(c.facilityId);
      if (it.intersectionId === c.mapping.intersectionId && c.mapping.reviewPriority === "rule-match") entry.ruleMatchFacilityIds.add(c.facilityId);
    }
    const check = latest.get(c.mapping.intersectionId), observation = check?.directions[c.mapping.suggestedSignalDirection];
    const state = published.has(c.facilityId) ? "published" : check && now - Date.parse(check.checkedAt) > 86400000 ? "needs-refresh" : observation?.available === true ? "geometry-review"
      : observation?.available === false ? "observed-unavailable" : "needs-signal-check";
    return { facilityId: c.facilityId, intersectionId: c.mapping.intersectionId, suggestedDirection: c.mapping.suggestedSignalDirection,
      state, geometryWarnings: c.mapping.reasons, checkedAt: check?.checkedAt ?? null };
  });
  const queue = [...intersections.values()].map(it => ({ ...it, facilityIds: [...it.facilityIds], ruleMatchFacilityIds: [...it.ruleMatchFacilityIds],
    checkedAt: latest.get(it.intersectionId)?.checkedAt ?? null,
    fresh: latest.has(it.intersectionId) && now - Date.parse(latest.get(it.intersectionId).checkedAt) <= 86400000 }));
  queue.sort((a, b) => Number(Boolean(a.checkedAt)) - Number(Boolean(b.checkedAt))
    || b.ruleMatchFacilityIds.length - a.ruleMatchFacilityIds.length || b.facilityIds.length - a.facilityIds.length
    || Number(a.intersectionId) - Number(b.intersectionId));
  return { generatedAt: new Date(now).toISOString(), checkFreshnessHours: 24,
    summary: { candidateFacilities: facilities.length, publishedCatalogRecords: catalog.filter(c => c.status === "approved").length,
      candidateIntersections: queue.length, checkedIntersections: queue.filter(it => it.checkedAt).length,
      freshIntersections: queue.filter(it => it.fresh).length,
      pendingIntersections: queue.filter(it => !it.checkedAt).length,
      facilityStates: Object.fromEntries(["published", "geometry-review", "observed-unavailable", "needs-signal-check", "needs-refresh"].map(state => [state, facilities.filter(c => c.state === state).length])) },
    intersections: queue, facilities };
}

async function main() {
  const [input, output] = process.argv.slice(2);
  if (!input || !output || resolve(input) === resolve(output)) throw Error("사용법: node scripts/seoul-coverage-plan.mjs <매핑.json> <출력.json>");
  const target = resolve(output), dataRoot = resolve("data-work");
  if (!target.startsWith(dataRoot + "/") && !target.startsWith(dataRoot + "\\")) throw Error("생성 계획은 Git 제외 data-work 폴더에 저장하세요.");
  const mapping = JSON.parse(await readFile(input, "utf8")), checks = [];
  for (const name of await readdir("data-work")) {
    if (!/^signal-\d+\.json$/.test(name)) continue;
    checks.push(JSON.parse(await readFile(resolve("data-work", name), "utf8")));
  }
  const plan = coveragePlan(mapping, checks, catalogRecords);
  await writeFile(output, JSON.stringify(plan, null, 2) + "\n");
  console.log(JSON.stringify(plan.summary, null, 2));
}
if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) await main();
