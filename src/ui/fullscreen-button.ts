import '../register/ui/fullscreen-button'
import { createElementComponent } from './createElementComponent'
import { buttonProps } from './props'

/**
 * Toggles fullscreen for the associated player.
 */
export const FullscreenButton = /* @__PURE__ */ createElementComponent(
  'FullscreenButton',
  'media-fullscreen-button',
  buttonProps,
)
