import '../register/ui/gesture'
import type { GestureElement } from '@videojs/html'
import type { PropType } from 'vue'
import { createElementComponent } from './createElementComponent'
import { optionalBoolean } from './props'

/**
 * Runs a player action when a matching tap or double tap occurs.
 */
export const MediaGesture = /* @__PURE__ */ createElementComponent(
  'MediaGesture',
  'media-gesture',
  {
    /**
     * Recognizes a tap or double tap.
     */
    type: String as PropType<GestureElement['type']>,
    /**
     * Built-in or custom player action to invoke on a matching gesture.
     */
    action: String as PropType<GestureElement['action']>,
    /**
     * Action-specific numeric argument, such as the number of seconds to seek.
     */
    value: Number,
    /**
     * Limits the gesture to mouse, touch, or pen input. Omit it to accept all pointer
     * types.
     */
    pointer: String as PropType<GestureElement['pointer']>,
    /**
     * Optional horizontal region of the player that accepts the gesture.
     */
    region: String as PropType<GestureElement['region']>,
    /**
     * Disables interaction when true. Omit it to use the underlying element’s behavior.
     */
    disabled: optionalBoolean,
  },
)
