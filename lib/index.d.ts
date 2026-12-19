import z from "@deepseek-ai/schemastery";
import { Context, Volatile } from "@deepseek-ai/cordis";
//#region src/types.d.ts
/** Validated DSH configuration: every field is projected to the Client face as a volatile reference. */
interface ChatAssistantConfig {
  /** Slash command names to register; the first one is the canonical creator. */
  readonly commandNames: Volatile<readonly string[]>;
  /** Show the selection chip ("打开辅助对话") when text is selected in the page. */
  readonly selectionChip: Volatile<boolean>;
}
//#endregion
//#region src/index.d.ts
/**
 * dsh-chat-assistant host face (方案 B).
 *
 * The Host face owns the configuration schema and projects its volatile fields
 * to the browser face. The fork-based auxiliary chat itself is entirely
 * client-orchestrated — `sessions.fork`, `session/rename`,
 * `session/selectModel`, and `workspace/archiveSession` are client remotes,
 * and the `/side` entry is a client-side command contribution.
 *
 * @module dsh-chat-assistant
 */
/** Cordis plugin name used by loader diagnostics. */
declare const name = "dsh-chat-assistant";
/** Host services this face consumes (none). */
declare const inject: readonly string[];
/** Validated configuration shape, shared with the browser face. */
type Config = ChatAssistantConfig;
/**
 * Host configuration schema. DSH 0.3 syncs volatile fields to the Client face
 * as `SyncedConfig` references instead of passing the raw row config there.
 */
declare const Config: z<Schemastery.ObjectS<NoInfer<{
  commandNames: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
  selectionChip: z<boolean, boolean, "volatile-defined">;
}>>, Schemastery.ObjectT<NoInfer<{
  commandNames: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
  selectionChip: z<boolean, boolean, "volatile-defined">;
}>>, "plain">;
/**
 * Host plugin body: validate strict key policy, then do nothing. All behaviour
 * lives in the browser face; unknown keys are rejected here because
 * Schemastery object schemas otherwise preserve them.
 *
 * @param _ctx - host context (unused).
 * @param config - schema-validated config, including volatile references.
 */
declare function apply(_ctx: Context, config: Config): void;
//#endregion
export { Config, apply, inject, name };
//# sourceMappingURL=index.d.ts.map