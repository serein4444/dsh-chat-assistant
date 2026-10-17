# 更新日志

本项目遵循语义化版本。第三方插件，兼容 DeepSeek Harness 0.2.0-rc.2 – 0.2.1-rc.1。

## 1.0.4

适配 DeepSeek Harness **0.2.1-rc.1**（cordis 4.0.5）。**无功能变更，无代码改动**：新平台的全部契约面经实测兼容，本版只更新靶点与元数据。

- 依赖基线升至 `0.2.1-rc.1`（全部 `@deepseek-ai/dsh-*` 同版本）；`peerDependencies` 的 cordis 升至 `~4.0.5`；
- 新增 `engines.dsh: ">=0.2.0-rc.2 <0.3.0"`：声明已验证的 DSH 版本窗口。DSH 0.2.1 起新增该门禁——声明后由它单独决定，不满足则插件被拒绝加载并提示版本不符；
- `tsdown.config.ts`：`external` → `deps.neverBundle`，消除 tsdown 0.22 的弃用警告；
- 重新生成 `pnpm-lock.yaml`（pnpm 11.25.0）；
- 新增 `pnpm-workspace.yaml`：以逐包 `minimumReleaseAgeExclude` 豁免本版涉及的 77 个新包。pnpm 11 内置供应链冷却策略（新发布包需过 1 天），0.2.1-rc.1 刚发布会被拦下；豁免清单精确到 `包@版本`，全局策略对未列的包仍然生效。

**兼容性核对（0.2.1-rc.1 实测）**：`sidebar.right.pane.tab` 席位与 `keepMounted`、`registerCloseHandler`/`closeIn`/`tabsIn`/`mounted`、`conversation.content` 工厂（仍只输出 body，props `{variant, phase, hero}` 未变）、草稿附件 API、`sessions.fork`/`rename`/`selectModel`/`archiveSession` 全部保留，签名一致。typecheck（宿主/浏览器/声明三面）、构建与产物均无变化。

## 1.0.3

- 无功能变更：用于验证 npm Trusted Publishing（OIDC）零令牌发布通道。
- 发布由 GitHub Actions 通过 OIDC 完成，包版本带 provenance 证明。

## 1.0.2

- 文档：README 增加 npm 版本/下载/许可证徽章、npm 包页与 GitHub Releases 直链。
- 无功能变更。

## 1.0.1

- 无功能变更：用于验证 GitHub Actions 自动发布通道（推 tag 即构建、发布并生成 Release）。

## 1.0.0

首个稳定版：DSH 辅助对话插件，**fork 普通会话 + 右侧栏停靠**（方案 B），纯客户端编排、零运行时依赖、宿主面空操作。

**核心能力**

- 辅助对话 = 从主会话 `fork` 出的普通会话，以 `auxchat` 标签类型停靠在右侧栏（支持分栏 / 全屏 / 折叠，`keepMounted` 常挂载）；
- 继承主会话已完成轮次前缀，转录可滚动回看；
- 多开自动编号「辅助对话 N」，编号删除后可复用；重复打开幂等聚焦；同一父会话创建单飞（双击不会 fork 两个）；
- 创建时可按模型目录另开；fork 是普通会话，窗口内 `/model` 随时切换。

**入口（全按键，命令可选）**

- 主会话 header「辅助对话 ▾」菜单：打开/聚焦 · 另开一个 · 按模型另开 · 附加约束文件 · 删除；
- 辅助对话窗口右上 ⋯ 工具条（全屏模式同样可用）：附加约束文件 · 删除本对话 · 另开一个；
- 划词浮条：打开辅助对话（并入最近）/ 新开辅助对话；
- 斜杠命令 `/side` 与 `/btw`。

**划词引用（打包式）**

- 引文打包为 `.md` 附件芯片，不占输入框正文，随下一条消息原生发送；
- 多选合并为一颗芯片（≤8 条、总量 ≤16000 字、同文去重、单条 4000 字截断），文件内按「## 引用 N」分节。

**约束文件**

- fork 诞生时自动附上《对话约束.md》：历史仅供参考 / 不自动续做父任务 / 明确要求才改工作区 / 修改留记录；
- 删除芯片即解除约束；窗口内可随时重新附加（替换式，连点不重复）。

**生命周期**

- 显式关闭标签即自动归档该会话（折叠侧栏不算关闭）；
- 会话目录对账：辅助对话在别处被归档 → 残留标签自动关闭；主会话被归档 → 名下辅助对话全部归档；
- 状态存 localStorage `dsh.chat-assistant.registry.v1`，损坏数据自动丢弃。

**配置**

- `commandNames`（默认 `[side, btw]`，全部注册）、`selectionChip`（划词浮条开关）；未知键与错误类型在加载时显式报错。

**已知限制**

- 上下文为 fork 时快照，主会话后续消息不同步；
- 约束为提示词级（随首条消息进入模型上下文），非沙箱强制；
- 0.7.1 之前创建的旧辅助对话不追溯补挂约束（可用 ⋯ 菜单手动附加）。
