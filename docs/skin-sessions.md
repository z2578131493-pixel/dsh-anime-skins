# anime-skin 多会话调试协调表

> 用途：避免上下文过长，将不同皮肤的调试分散到多个 **DSH 会话**，由“总理会话”统一汇总。
> 总理会话 = 当前工作区的主会话，负责分支管理、待办追踪、合并与验证。
> 运行方式：**串行**（一个皮肤会话做完再开下一个）；各 DSH 会话共享同一工作区，用 git 分支隔离每次改动。

## 基线

- 基线 commit：`aa49472`（`chore: baseline before skin-split sessions (v6 layout wip)`）
- 所有皮肤分支都从该基线创建。
- `lib/client.js` 是单文件集中逻辑，多会话并行时请避免直接互相覆盖；每个会话只改自己皮肤对应的分支。

## 分支与皮肤对应

| 皮肤 id | 名称 | 分支 | 状态 | 负责会话 |
| --- | --- | --- | --- | --- |
| `sao` | 亚丝娜 | `skin/sao` | 未开始 |  |
| `eva-asuka` | 明日香 | `skin/eva-asuka` | 未开始 |  |
| `katou-megumi` | 加藤惠 | `skin/katou-megumi` | 未开始 |  |
| `tohsaka-rin` | 远坂凛 | `skin/tohsaka-rin` | 未开始 |  |
| `artoria` | 阿尔托莉雅 | `skin/artoria` | 未开始 |  |

## 工作流程

1. 每个皮肤会话开始前，先确认当前分支是 `skin/<皮肤id>`：
   ```bash
   git switch skin/<皮肤id>
   git pull --ff-only origin skin/<皮肤id>  # 如有远端
   ```
2. 只修改与该皮肤相关的代码，优先改 `buildSkinCss()` 中对应 `skinId` 的分支块；不要大范围动公共 CSS/逻辑。
3. 完成一段可验证状态后：
   ```bash
   npm run check
   git add lib/client.js
   git commit -m "skin(<id>): <改动说明>"
   ```
4. 不要直接合并到 `main`，把状态留给总理会话汇总；如需同步协调信息，更新本文件“状态”列或告知总理会话。
5. 总理会话负责：收集各分支 → 解决冲突 → `npm run check` → 合并/整理 → 统一 UI 验证。

## 注意事项

- 当前未提交改动已作为基线提交，之后各分支不要在未确认的情况下随意 `git reset` 或 `git checkout .`。
- 如果同一文件出现冲突，以 `lib/client.js` 中皮肤各自段落为主，公共部分以总理会话裁决。
- 每个皮肤会话应尽量只在其分支上提交，不要推送到 `main`。
