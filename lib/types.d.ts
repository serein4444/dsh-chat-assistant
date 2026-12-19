/** Shared Host/Client configuration shape. Browser plugins receive these fields as synced references. */
import type { Volatile } from '@deepseek-ai/cordis';
/** Validated DSH configuration: every field is projected to the Client face as a volatile reference. */
export interface ChatAssistantConfig {
    /** Slash command names to register; the first one is the canonical creator. */
    readonly commandNames: Volatile<readonly string[]>;
    /** Show the selection chip ("打开辅助对话") when text is selected in the page. */
    readonly selectionChip: Volatile<boolean>;
}
