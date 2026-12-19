/**
 * Configuration helpers shared by both plugin faces.
 *
 * The Host owns the Schemastery `Config` schema (see src/index.ts); DSH projects
 * its volatile fields to the browser as stable references. The browser resolves
 * the current snapshots here and validates them again at the boundary.
 */
import type { SyncedConfig } from '@deepseek-ai/dsh-client-config/types'
import type { ChatAssistantConfig } from './types.ts'

/** Plain, validated configuration values used by the browser face. */
export interface ChatAssistantSettings {
  /** Slash command names to register; the first one is the canonical creator. */
  readonly commandNames: readonly string[]
  /** Show the selection chip ("打开辅助对话") when text is selected in the page. */
  readonly selectionChip: boolean
}

/** Default command names: `/side` primary, `/btw` as a synonym. */
export const DEFAULT_COMMAND_NAMES: readonly string[] = ['side', 'btw']

const KNOWN_KEYS = new Set(['commandNames', 'selectionChip'])

/** Accepted slash command name. */
export const COMMAND_NAME = /^[a-z][a-z0-9_-]*$/u

function fail(key: string, problem: string): never {
  throw new Error(`dsh-chat-assistant: config.${key} ${problem}`)
}

function requireObject(raw: unknown): Readonly<Record<string, unknown>> {
  if (raw === undefined || raw === null) return {}
  if (typeof raw !== 'object' || Array.isArray(raw)) fail('', 'must be an object when present')
  return raw as Readonly<Record<string, unknown>>
}

/**
 * Validate and default one composed row config. Fails loud on wrong types,
 * unknown keys (typo protection), and malformed command names.
 *
 * History note: the 0.1.x subagent-era keys (`provider`, `label`,
 * `standbyPrompt`, `agentOptions`) were removed with the fork redesign
 * (方案 B) and are now rejected as unknown so stale row configs surface
 * instead of silently doing nothing.
 *
 * @param raw - the composed `config` value of the plugin row.
 * @returns the resolved configuration both faces use.
 */
export function normalizeConfig(raw: unknown): ChatAssistantSettings {
  const source = requireObject(raw)
  for (const key of Object.keys(source)) {
    if (!KNOWN_KEYS.has(key)) fail(key, 'is not a recognized configuration key')
  }

  let commandNames = DEFAULT_COMMAND_NAMES
  if (source.commandNames !== undefined) {
    if (!Array.isArray(source.commandNames) || source.commandNames.length === 0) {
      fail('commandNames', 'must be a non-empty string array when present')
    }
    const seen = new Set<string>()
    for (const name of source.commandNames) {
      if (typeof name !== 'string' || !COMMAND_NAME.test(name)) {
        fail('commandNames', `entries must match ${COMMAND_NAME.source}, got ${JSON.stringify(name)}`)
      }
      if (seen.has(name)) fail('commandNames', `entries must be unique, got duplicate ${JSON.stringify(name)}`)
      seen.add(name)
    }
    commandNames = [...source.commandNames]
  }

  if (source.selectionChip !== undefined && typeof source.selectionChip !== 'boolean') {
    fail('selectionChip', 'must be a boolean when present')
  }

  return {
    commandNames,
    selectionChip: source.selectionChip ?? true,
  }
}

/**
 * Read the current values of DSH's synced configuration references.
 * Absent values fall back to the documented defaults; malformed values fail
 * loudly instead of silently changing plugin behaviour.
 *
 * @param config - the Client face's `SyncedConfig<ChatAssistantConfig>`.
 * @returns plain validated settings for the current activation/update.
 */
export function resolveClientConfig(config: SyncedConfig<ChatAssistantConfig>): ChatAssistantSettings {
  return normalizeConfig({
    commandNames: config.commandNames.get(),
    selectionChip: config.selectionChip.get(),
  })
}
