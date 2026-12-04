import '../register/ui/live-button'
import { createElementComponent } from './createElementComponent'
import { buttonProps } from './props'

/**
 * Displays live status and jumps back to the live edge when activated.
 */
export const LiveButton = /* @__PURE__ */ createElementComponent(
  'LiveButton',
  'media-live-button',
  buttonProps,
)
