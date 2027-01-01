// Local-only workbench. No upstream signal requests, quota reservations or production writes.
import { createServer } from "node:http";
import { readFile, writeFile, rename, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { randomBytes } from "node:crypto";
import { mapClient } from "../worker/map-client.js";
import { catalogRecords } from "../worker/catalog-data.js";
import { reviewReasons } from "./map-signal-directions.mjs";
import { buildCandidateQueue, loadReviewInputs, validateReviewState, recordReviewDecision, exportReviewBatch, queueLabels, holdLabels } from "./candidate-review.mjs";

export async function createReviewServer({ mappingPath, dataRoot, reviewsRoot, statePath, key = "", catalog = catalogRecords }) {
  const target = resolve(statePath), root = resolve(dataRoot);
  if (!target.startsWith(root + "/") && !target.startsWith(root + "\\")) throw Error("검토 저장 파일은 Git 제외 data-work 안에 두세요.");
  if (target === resolve(mappingPath) || /^signal-\d+\.json$/.test(target.split(/[\\/]/).at(-1))) throw Error("원본·관측 파일을 덮어쓸 수 없습니다.");
  if (key && !/^[a-f0-9]{32}$/i.test(key)) throw Error("카카오 JavaScript 키 파일 형식을 확인하세요.");
  let inputs = await loadReviewInputs(mappingPath, root, reviewsRoot, catalog);
  const readState = async () => {
    try { return JSON.parse(await readFile(target, "utf8")); }
    catch (error) { if (error.code === "ENOENT") return inputs.state; throw error; }
  };
  inputs.state = await readState(); validateReviewState(inputs.state, inputs.mapping);
  const html = await readFile(new URL("./candidate-review.html", import.meta.url));
  const client = await readFile(new URL("./candidate-review-client.js", import.meta.url));
  const token = randomBytes(24).toString("hex");
  let pending = Promise.resolve();
  const refresh = async () => {
    const state = await readState();
    inputs = await loadReviewInputs(mappingPath, root, reviewsRoot, catalog, state);
    validateReviewState(state, inputs.mapping);
  };
  const server = createServer(async (req, res) => {
    res.setHeader("Cache-Control", "no-store"); res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "no-referrer");
    const origin = `http://127.0.0.1:${server.address().port}`;
    const send = (value, status = 200, type = "application/json") => {
      res.writeHead(status, { "Content-Type": type + "; charset=utf-8" });
      res.end(type === "application/json" ? JSON.stringify(value) : value);
    };
    if (req.headers.host !== new URL(origin).host) { send({ error: "로컬 주소로 접속하세요." }, 403); return; }
    try {
      if (req.method === "GET") {
        if (req.url === "/") { send(html, 200, "text/html"); return; }
        if (req.url === "/map.js") { send(mapClient, 200, "text/javascript"); return; }
        if (req.url === "/client.js") { send(client, 200, "text/javascript"); return; }
        if (req.url === "/config") { send({ kakaoMapJsKey: key || null, token, queueLabels, holdLabels, reviewReasons }); return; }
        if (req.url === "/report") {
          // Serialize reads and writes so a refresh cannot replace a just-saved state.
          const job = pending.then(async () => { await refresh(); send(buildCandidateQueue(inputs)); });
          pending = job.catch(() => {}); await job; return;
        }
      }
      if (req.method !== "POST" || !["/decision", "/export"].includes(req.url)) { send({ error: "없는 경로입니다." }, 404); return; }
      if (req.headers.origin !== origin || req.headers["x-review-token"] !== token
        || req.headers["content-type"] !== "application/json") { send({ error: "같은 검토 화면에서 요청하세요." }, 403); return; }
      const chunks = []; let bytes = 0;
      for await (const chunk of req) {
        bytes += chunk.length; if (bytes > 65536) { send({ error: "검토 요청이 너무 큽니다." }, 413); return; }
        chunks.push(chunk);
      }
      const data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
      const job = pending.then(async () => {
        await refresh();
        if (data.expectedRevision !== inputs.state.revision) { send({ error: "다른 창에서 수정됐습니다. 목록을 새로고침하세요." }, 409); return; }
        if (req.url === "/export") { send(exportReviewBatch(inputs, data.facilityIds, data)); return; }
        if (data.action === "approve-map" && data.mapConfirmed !== true) throw Error("지도 로딩 후 실제 도로·시설 대조 확인이 필요합니다.");
        const state = recordReviewDecision(inputs, data);
        await mkdir(dirname(target), { recursive: true });
        // Exclusive temporary file + atomic replacement; failed saves never replace in-memory state.
        const temporary = target + "." + randomBytes(8).toString("hex") + ".tmp";
        await writeFile(temporary, JSON.stringify(state, null, 2) + "\n", { flag: "wx" });
        await rename(temporary, target);
        inputs.state = state;
        send({ revision: state.revision, event: state.events.at(-1) });
      });
      pending = job.catch(() => {}); await job;
    } catch (error) { if (!res.headersSent) send({ error: error.message }, 400); else res.end(); }
  });
  return server;
}

async function main() {
  const [mappingPath, keyPath, stateArg] = process.argv.slice(2);
  if (!mappingPath) throw Error("사용법: node scripts/review-candidates.mjs <매핑.json> [카카오JavaScript키파일] [data-work/검토상태.json]");
  const key = (keyPath ? await readFile(keyPath, "utf8") : process.env.KAKAO_MAP_JS_KEY || "").trim();
  const server = await createReviewServer({ mappingPath, key, statePath: stateArg || "data-work/candidate-review-state.json",
    dataRoot: "data-work", reviewsRoot: "catalog-reviews" });
  server.listen(4174, "127.0.0.1", () => console.log("일괄 후보 검토: http://127.0.0.1:4174 · 신호 API 호출 없음 · 종료 후에도 검토 파일 유지"));
}
if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) await main();
