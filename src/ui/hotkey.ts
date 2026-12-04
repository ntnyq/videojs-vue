import '../register/ui/hotkey'
import type { HotkeyElement } from '@videojs/html'
import type { PropType } from 'vue'
import { createElementComponent } from './createElementComponent'
import { optionalBoolean } from './props'

/**
 * Binds a key pattern to an action on the associated player.
 */
export const Hotkey = /* @__PURE__ */ createElementComponent(
  'Hotkey',
  'media-hotkey',
  {
    /**
     * Key pattern such as `Space` or `Mod+k`.
     */
    keys: String,
    /**
     * Player action to invoke when the key pattern matches.
     */
    action: String as PropType<HotkeyElement['action']>,
    /**
     * Action-specific numeric argument, such as the seek distance in seconds.
     */
    value: Number,
    /**
     * Disables interaction when true. Omit it to use the underlying element’s behavior.
     */
    disabled: optionalBoolean,
    /**
     * Whether the shortcut listens within the player or across the document.
     * @default 'player'
     */
    target: String as PropType<HotkeyElement['target']>,
  },
)
