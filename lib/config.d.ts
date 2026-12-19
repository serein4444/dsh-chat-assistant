/**
 * Configuration helpers shared by both plugin faces.
 *
 * The Host owns the Schemastery `Config` schema (see src/index.ts); DSH projects
 * its volatile fields to the browser as stable references. The browser resolves
 * the current snapshots here and validates them again at the boundary.
 */
import type { SyncedConfig } from '@deepseek-ai/dsh-client-config/types';
import type { ChatAssistantConfig } from './types.ts';
/** Plain, validated configuration values used by the browser face. */
export interface ChatAssistantSettings {
    /** Slash command names to register; the first one is the canonical creator. */
    readonly commandNames: readonly string[];
    /** Show the selection chip ("打开辅助对话") when text is selected in the page. */
    readonly selectionChip: boolean;
}
/** Default command names: `/side` primary, `/btw` as a synonym. */
export declare const DEFAULT_COMMAND_NAMES: readonly string[];
/** Accepted slash command name. */
export declare const COMMAND_NAME: RegExp;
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
export declare function normalizeConfig(raw: unknown): ChatAssistantSettings;
/**
 * Read the current values of DSH's synced configuration references.
 * Absent values fall back to the documented defaults; malformed values fail
 * loudly instead of silently changing plugin behaviour.
 *
 * @param config - the Client face's `SyncedConfig<ChatAssistantConfig>`.
 * @returns plain validated settings for the current activation/update.
 */
export declare function resolveClientConfig(config: SyncedConfig<ChatAssistantConfig>): ChatAssistantSettings;
