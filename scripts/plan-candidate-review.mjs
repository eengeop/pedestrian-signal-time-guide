// Reproducible offline snapshot of the same queue used by the workbench.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { pathToFileURL } from "node:url";
import { catalogRecords } from "../worker/catalog-data.js";
import { loadReviewInputs, buildCandidateQueue } from "./candidate-review.mjs";

export async function planCandidateReview(mappingPath, outputPath, statePath) {
  const target = resolve(outputPath), root = resolve("data-work");
  if (!target.startsWith(root + "/") && !target.startsWith(root + "\\")) throw Error("후보 목록은 Git 제외 data-work에 저장하세요.");
  const storedStatePath = statePath || resolve(root, "candidate-review-state.json");
  if ([mappingPath, storedStatePath].some(p => resolve(p) === target)
    || /^signal-\d+\.json$/.test(target.split(/[\\/]/).at(-1))) throw Error("원본·관측·검토 이력을 덮어쓸 수 없습니다.");
  let state;
  try { state = JSON.parse(await readFile(storedStatePath, "utf8")); }
  catch (error) { if (error.code !== "ENOENT") throw error; }
  const inputs = await loadReviewInputs(mappingPath, root, "catalog-reviews", catalogRecords, state);
  const report = buildCandidateQueue(inputs);
  try {
    const previous = JSON.parse(await readFile(target, "utf8"));
    if (previous.events || previous.candidates || previous.directions) throw Error("기존 원본·관측·검토 이력 파일에는 후보 목록을 쓸 수 없습니다.");
  } catch (error) { if (error.code !== "ENOENT") throw error; }
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, JSON.stringify(report, null, 2) + "\n");
  return report;
}
if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const [mappingPath, outputPath, statePath] = process.argv.slice(2);
  if (!mappingPath || !outputPath) throw Error("사용법: node scripts/plan-candidate-review.mjs <매핑.json> <data-work/후보목록.json> [검토상태.json]");
  console.log(JSON.stringify((await planCandidateReview(mappingPath, outputPath, statePath)).summary, null, 2));
}
