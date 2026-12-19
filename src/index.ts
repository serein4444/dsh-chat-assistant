import type { Context } from '@deepseek-ai/cordis'
import z from '@deepseek-ai/schemastery'
import { COMMAND_NAME, DEFAULT_COMMAND_NAMES } from './config.ts'
import type { ChatAssistantConfig } from './types.ts'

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
export const name = 'dsh-chat-assistant'

/** Host services this face consumes (none). */
export const inject: readonly string[] = []

/** Validated configuration shape, shared with the browser face. */
export type Config = ChatAssistantConfig

/**
 * Host configuration schema. DSH 0.3 syncs volatile fields to the Client face
 * as `SyncedConfig` references instead of passing the raw row config there.
 */
export const Config = z.object({
  commandNames: z.array(z.string().pattern(COMMAND_NAME))
    .min(1)
    .default([...DEFAULT_COMMAND_NAMES])
    .volatile(),
  selectionChip: z.boolean().default(true).volatile(),
})

const KNOWN_KEYS = new Set(['commandNames', 'selectionChip'])

/**
 * Host plugin body: validate strict key policy, then do nothing. All behaviour
 * lives in the browser face; unknown keys are rejected here because
 * Schemastery object schemas otherwise preserve them.
 *
 * @param _ctx - host context (unused).
 * @param config - schema-validated config, including volatile references.
 */
export function apply(_ctx: Context, config: Config): void {
  for (const key of Object.keys(config)) {
    if (!KNOWN_KEYS.has(key)) {
      throw new Error(`dsh-chat-assistant: config.${key} is not a recognized configuration key`)
    }
  }
}
