import '../register/ui/buffering-indicator'
import { createElementComponent } from './createElementComponent'

/**
 * Provides a visible indicator while the player is buffering.
 *
 * The `delay` prop is measured in milliseconds and defaults to 500.
 */
export const BufferingIndicator = /* @__PURE__ */ createElementComponent(
  'BufferingIndicator',
  'media-buffering-indicator',
  { delay: Number },
)
