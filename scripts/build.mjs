import { copyFile, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const dist = resolve(root, "dist");
await rm(dist, { recursive: true, force: true });
await mkdir(resolve(dist, "server"), { recursive: true });
await mkdir(resolve(dist, ".openai"), { recursive: true });
await copyFile(resolve(root, "worker/index.js"), resolve(dist, "server/index.js"));
await copyFile(resolve(root, "worker/auth.js"), resolve(dist, "server/auth.js"));
await copyFile(resolve(root, "worker/auth-page.js"), resolve(dist, "server/auth-page.js"));
await copyFile(resolve(root, "worker/guide.js"), resolve(dist, "server/guide.js"));
await copyFile(resolve(root, "worker/crosswalks.js"), resolve(dist, "server/crosswalks.js"));
await copyFile(resolve(root, "worker/app-client.js"), resolve(dist, "server/app-client.js"));
await copyFile(resolve(root, "worker/quota.js"), resolve(dist, "server/quota.js"));
await copyFile(resolve(root, "worker/signal-response.js"), resolve(dist, "server/signal-response.js"));
await copyFile(resolve(root, ".openai/hosting.json"), resolve(dist, ".openai/hosting.json"));
console.log("Built", dist);
