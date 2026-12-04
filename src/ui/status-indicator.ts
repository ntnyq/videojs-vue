import '../register/ui/status-indicator'
import type { StatusIndicatorElement } from '@videojs/html'
import type { PropType } from 'vue'
import { createElementComponent } from './createElementComponent'

/**
 * Displays brief visual feedback for the predicted result of a player input action.
 */
export const StatusIndicator = /* @__PURE__ */ createElementComponent(
  'StatusIndicator',
  'media-status-indicator',
  {
    /**
     * Comma- or space-separated input action names. Omit this filter to accept all
     * supported actions.
     */
    actions: String,
    /**
     * Milliseconds before feedback closes.
     * @default 800
     */
    closeDelay: Number,
    /**
     * Supplies feedback when the built-in derivation has no status. Returning `null`
     * leaves the indicator closed.
     */
    deriveCustomStatus: Function as PropType<
      StatusIndicatorElement['deriveCustomStatus']
    >,
  },
)
