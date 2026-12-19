import z from "@deepseek-ai/schemastery";
//#region src/config.ts
/** Default command names: `/side` primary, `/btw` as a synonym. */
const DEFAULT_COMMAND_NAMES = ["side", "btw"];
/** Accepted slash command name. */
const COMMAND_NAME = /^[a-z][a-z0-9_-]*$/u;
//#endregion
//#region src/index.ts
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
const name = "dsh-chat-assistant";
/** Host services this face consumes (none). */
const inject = [];
/**
* Host configuration schema. DSH 0.3 syncs volatile fields to the Client face
* as `SyncedConfig` references instead of passing the raw row config there.
*/
const Config = z.object({
	commandNames: z.array(z.string().pattern(COMMAND_NAME)).min(1).default([...DEFAULT_COMMAND_NAMES]).volatile(),
	selectionChip: z.boolean().default(true).volatile()
});
const KNOWN_KEYS = /* @__PURE__ */ new Set(["commandNames", "selectionChip"]);
/**
* Host plugin body: validate strict key policy, then do nothing. All behaviour
* lives in the browser face; unknown keys are rejected here because
* Schemastery object schemas otherwise preserve them.
*
* @param _ctx - host context (unused).
* @param config - schema-validated config, including volatile references.
*/
function apply(_ctx, config) {
	for (const key of Object.keys(config)) if (!KNOWN_KEYS.has(key)) throw new Error(`dsh-chat-assistant: config.${key} is not a recognized configuration key`);
}
//#endregion
export { Config, apply, inject, name };

//# sourceMappingURL=index.js.map