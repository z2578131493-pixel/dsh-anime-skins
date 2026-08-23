/**
 * dsh-anime-skins — 动漫角色主题皮肤（客户端插件）。
 * host 侧主要提供插件内资源的静态路由：Rin 背景视频通过 DSH webServer
 * 提供给浏览器端使用，避免依赖用户本地额外静态服务器。
 * @module dsh-anime-skins
 */

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const name = 'dsh-anime-skins'

export const inject = []

const HERE = path.dirname(fileURLToPath(import.meta.url));
const RIN_VIDEO = path.join(HERE, "..", "videos", "rin-bg.mp4");

export function apply(ctx) {
  ctx.inject(["webServer"], (wctx) => {
    const webServer = wctx.get("webServer");
    const dispose = webServer.register({
      kind: "exact",
      path: "/api/dsh-anime-skins/rin-bg.mp4",
      handler: async (req, res) => {
        try {
          if (!existsSync(RIN_VIDEO)) {
            res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
            res.end("Rin background video not found");
            return;
          }
          const data = readFileSync(RIN_VIDEO);
          res.writeHead(200, {
            "Content-Type": "video/mp4",
            "Content-Length": data.length,
            "Cache-Control": "no-cache",
          });
          res.end(data);
        } catch (error) {
          res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
          res.end(String(error?.message ?? error));
        }
      },
    });
    wctx.effect(() => dispose, "dsh-anime-skins: rin video route");
  });
}
